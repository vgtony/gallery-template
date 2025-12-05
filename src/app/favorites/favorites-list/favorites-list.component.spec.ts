import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavoritesListComponent } from './favorites-list.component';
import { FavoritesService } from '../../services/favorites.service';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { Photo } from '../../models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('FavoritesListComponent', () => {
  let component: FavoritesListComponent;
  let fixture: ComponentFixture<FavoritesListComponent>;
  let favoritesService: jasmine.SpyObj<FavoritesService>;
  let router: jasmine.SpyObj<Router>;
  let favoritesSubject: BehaviorSubject<Photo[]>;

  const mockFavorites: Photo[] = [
    { id: 1, url: 'https://picsum.photos/200/300?random=1' },
    { id: 2, url: 'https://picsum.photos/200/300?random=2' }
  ];

  beforeEach(() => {
    favoritesSubject = new BehaviorSubject<Photo[]>(mockFavorites);
    const favoritesServiceSpy = jasmine.createSpyObj('FavoritesService', ['getAll'], {
      favoritesStream: favoritesSubject.asObservable()
    });
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      declarations: [FavoritesListComponent],
      providers: [
        { provide: FavoritesService, useValue: favoritesServiceSpy },
        { provide: Router, useValue: routerSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(FavoritesListComponent);
    component = fixture.componentInstance;
    favoritesService = TestBed.inject(FavoritesService) as jasmine.SpyObj<FavoritesService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should subscribe to favorites stream on init', () => {
    fixture.detectChanges();
    expect(component.favorites).toEqual(mockFavorites);
  });

  it('should update favorites when stream emits new values', () => {
    fixture.detectChanges();
    const newFavorites: Photo[] = [{ id: 3, url: 'https://picsum.photos/200/300?random=3' }];
    favoritesSubject.next(newFavorites);
    expect(component.favorites).toEqual(newFavorites);
  });

  it('should navigate to photo detail when openDetail is called', () => {
    const photo = mockFavorites[0];
    component.openDetail(photo);
    expect(router.navigate).toHaveBeenCalledWith(['/photos', photo.id]);
  });

  it('should unsubscribe on destroy', () => {
    fixture.detectChanges();
    spyOn(component['subscription']!, 'unsubscribe');
    component.ngOnDestroy();
    expect(component['subscription']!.unsubscribe).toHaveBeenCalled();
  });

  it('should handle empty favorites list', () => {
    favoritesSubject.next([]);
    fixture.detectChanges();
    expect(component.favorites).toEqual([]);
    expect(component.favorites.length).toBe(0);
  });

  it('should display all favorite photos', () => {
    fixture.detectChanges();
    const photoCards = fixture.nativeElement.querySelectorAll('app-photo-card');
    expect(photoCards.length).toBe(mockFavorites.length);
  });

  it('should update view when favorites change dynamically', () => {
    fixture.detectChanges();
    expect(component.favorites.length).toBe(2);

    const updatedFavorites = [mockFavorites[0]];
    favoritesSubject.next(updatedFavorites);
    fixture.detectChanges();

    expect(component.favorites.length).toBe(1);
    expect(component.favorites[0]).toEqual(mockFavorites[0]);
  });

  it('should pass correct photo to openDetail', () => {
    const testPhoto = mockFavorites[1];
    component.openDetail(testPhoto);
    expect(router.navigate).toHaveBeenCalledWith(['/photos', testPhoto.id]);
  });
});


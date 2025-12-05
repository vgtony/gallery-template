import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoDetailComponent } from './photo-detail.component';
import { ActivatedRoute, Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { of } from 'rxjs';
import { Photo } from '../../models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('PhotoDetailComponent', () => {
  let component: PhotoDetailComponent;
  let fixture: ComponentFixture<PhotoDetailComponent>;
  let favoritesService: jasmine.SpyObj<FavoritesService>;
  let router: jasmine.SpyObj<Router>;

  const mockPhoto: Photo = { id: 1, url: 'https://picsum.photos/200/300?random=1' };

  beforeEach(() => {
    const favoritesServiceSpy = jasmine.createSpyObj('FavoritesService', ['getById', 'remove']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const activatedRouteSpy = {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue('1')
        }
      }
    };

    TestBed.configureTestingModule({
      declarations: [PhotoDetailComponent],
      providers: [
        { provide: FavoritesService, useValue: favoritesServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(PhotoDetailComponent);
    component = fixture.componentInstance;
    favoritesService = TestBed.inject(FavoritesService) as jasmine.SpyObj<FavoritesService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    favoritesService.getById.and.returnValue(mockPhoto);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load photo by id on init', () => {
    fixture.detectChanges();
    expect(favoritesService.getById).toHaveBeenCalledWith(1);
    expect(component.photo).toEqual(mockPhoto);
  });

  it('should remove photo and navigate to favorites on removeAndBack', () => {
    component.photo = mockPhoto;
    component.removeAndBack();
    expect(favoritesService.remove).toHaveBeenCalledWith(mockPhoto.id);
    expect(router.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should not remove if photo is undefined', () => {
    component.photo = undefined;
    component.removeAndBack();
    expect(favoritesService.remove).not.toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should handle invalid photo id gracefully', () => {
    const activatedRouteSpy = TestBed.inject(ActivatedRoute) as any;
    activatedRouteSpy.snapshot.paramMap.get.and.returnValue('invalid');
    favoritesService.getById.and.returnValue(undefined);

    component.ngOnInit();
    expect(component.photo).toBeUndefined();
  });

  it('should display photo when loaded', () => {
    component.photo = mockPhoto;
    fixture.detectChanges();
    const imgElement = fixture.nativeElement.querySelector('img');
    expect(imgElement).toBeTruthy();
    expect(imgElement.src).toContain(mockPhoto.url);
  });

  it('should have remove button when photo exists', () => {
    component.photo = mockPhoto;
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    expect(button.textContent).toContain('Remove from favorites');
  });
});


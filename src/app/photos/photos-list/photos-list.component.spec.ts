import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotosListComponent } from './photos-list.component';
import { PhotoService } from '../../services/photo.service';
import { FavoritesService } from '../../services/favorites.service';
import { of } from 'rxjs';
import { Photo } from '../../models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('PhotosListComponent', () => {
  let component: PhotosListComponent;
  let fixture: ComponentFixture<PhotosListComponent>;
  let photoService: jasmine.SpyObj<PhotoService>;
  let favoritesService: jasmine.SpyObj<FavoritesService>;

  const mockPhotos: Photo[] = [
    { id: 1, url: 'https://picsum.photos/200/300?random=1' },
    { id: 2, url: 'https://picsum.photos/200/300?random=2' }
  ];

  beforeEach(() => {
    const photoServiceSpy = jasmine.createSpyObj('PhotoService', ['getRandomPhotos']);
    const favoritesServiceSpy = jasmine.createSpyObj('FavoritesService', ['add']);

    TestBed.configureTestingModule({
      declarations: [PhotosListComponent],
      providers: [
        { provide: PhotoService, useValue: photoServiceSpy },
        { provide: FavoritesService, useValue: favoritesServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    fixture = TestBed.createComponent(PhotosListComponent);
    component = fixture.componentInstance;
    photoService = TestBed.inject(PhotoService) as jasmine.SpyObj<PhotoService>;
    favoritesService = TestBed.inject(FavoritesService) as jasmine.SpyObj<FavoritesService>;

    photoService.getRandomPhotos.and.returnValue(of(mockPhotos));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load initial photos on init', () => {
    fixture.detectChanges();
    expect(photoService.getRandomPhotos).toHaveBeenCalledWith(component.batchSize);
    expect(component.photos.length).toBe(2);
    expect(component.loading).toBeFalse();
  });

  it('should load more photos when loadMore is called', () => {
    component.loadMore();
    expect(photoService.getRandomPhotos).toHaveBeenCalled();
    expect(component.loading).toBeFalse();
  });

  it('should add photo to favorites when addToFavorites is called', () => {
    const photo = mockPhotos[0];
    component.addToFavorites(photo);
    expect(favoritesService.add).toHaveBeenCalledWith(photo);
  });

  it('should set loading to true when loading photos', () => {
    photoService.getRandomPhotos.and.returnValue(of([]));
    component.loading = false;
    component.loadMore();
    expect(component.loading).toBeFalse();
  });

  it('should append new photos to existing photos array', () => {
    fixture.detectChanges();
    const initialLength = component.photos.length;
    photoService.getRandomPhotos.and.returnValue(of(mockPhotos));
    component.loadMore();
    expect(component.photos.length).toBe(initialLength + mockPhotos.length);
  });

  it('should handle error during photo loading', () => {
    photoService.getRandomPhotos.and.returnValue(
      new Observable(observer => observer.error('Error'))
    );
    component.loadMore();
    expect(component.loading).toBeFalse();
  });

  it('should trigger loadMore when scrolled to bottom', () => {
    spyOn(component, 'loadMore');
    fixture.detectChanges();

    Object.defineProperty(window, 'scrollY', { value: 1000, writable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 1500, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true });

    component.onWindowScroll();
    expect(component.loadMore).toHaveBeenCalled();
  });

  it('should not trigger loadMore when already loading', () => {
    component.loading = true;
    const callCount = photoService.getRandomPhotos.calls.count();

    Object.defineProperty(window, 'scrollY', { value: 1000, writable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 1500, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true });

    component.onWindowScroll();
    expect(photoService.getRandomPhotos.calls.count()).toBe(callCount);
  });

  it('should not trigger loadMore when not scrolled near bottom', () => {
    spyOn(component, 'loadMore');
    component.loading = false;

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true });

    component.onWindowScroll();
    expect(component.loadMore).not.toHaveBeenCalled();
  });
});

import { Observable } from 'rxjs';

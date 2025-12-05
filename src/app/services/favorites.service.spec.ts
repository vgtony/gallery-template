import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Photo } from '../models/photo.model';

describe('FavoritesService', () => {
  let service: FavoritesService;

  const mockPhotos: Photo[] = [
    { id: 1, url: 'https://picsum.photos/200/300?random=1' },
    { id: 2, url: 'https://picsum.photos/200/300?random=2' }
  ];

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [FavoritesService]
    });
    service = TestBed.inject(FavoritesService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty favorites', () => {
    expect(service.getAll()).toEqual([]);
  });

  it('should add photo to favorites', () => {
    service.add(mockPhotos[0]);
    expect(service.getAll().length).toBe(1);
    expect(service.getAll()[0]).toEqual(mockPhotos[0]);
  });

  it('should not add duplicate photos', () => {
    service.add(mockPhotos[0]);
    service.add(mockPhotos[0]);
    expect(service.getAll().length).toBe(1);
  });

  it('should remove photo from favorites', () => {
    service.add(mockPhotos[0]);
    service.add(mockPhotos[1]);
    service.remove(mockPhotos[0].id);
    expect(service.getAll().length).toBe(1);
    expect(service.getAll()[0]).toEqual(mockPhotos[1]);
  });

  it('should get photo by id', () => {
    service.add(mockPhotos[0]);
    const photo = service.getById(mockPhotos[0].id);
    expect(photo).toEqual(mockPhotos[0]);
  });

  it('should return undefined for non-existent id', () => {
    const photo = service.getById(999);
    expect(photo).toBeUndefined();
  });

  it('should persist favorites to localStorage', () => {
    service.add(mockPhotos[0]);
    const stored = localStorage.getItem('favorite-photos');
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored!);
    expect(parsed.length).toBe(1);
    expect(parsed[0]).toEqual(mockPhotos[0]);
  });

  it('should load favorites from localStorage on init', () => {
    localStorage.setItem('favorite-photos', JSON.stringify(mockPhotos));
    const newService = new FavoritesService();
    expect(newService.getAll()).toEqual(mockPhotos);
  });

  it('should emit favorites through stream when added', (done) => {
    service.favoritesStream.subscribe(favorites => {
      if (favorites.length > 0) {
        expect(favorites.length).toBe(1);
        expect(favorites[0]).toEqual(mockPhotos[0]);
        done();
      }
    });
    service.add(mockPhotos[0]);
  });

  it('should emit favorites through stream when removed', (done) => {
    service.add(mockPhotos[0]);
    service.add(mockPhotos[1]);

    service.favoritesStream.subscribe(favorites => {
      if (favorites.length === 1 && favorites[0].id === mockPhotos[1].id) {
        expect(favorites.length).toBe(1);
        expect(favorites[0]).toEqual(mockPhotos[1]);
        done();
      }
    });

    service.remove(mockPhotos[0].id);
  });

  it('should handle removing non-existent photo gracefully', () => {
    service.add(mockPhotos[0]);
    const initialLength = service.getAll().length;
    service.remove(999);
    expect(service.getAll().length).toBe(initialLength);
  });

  it('should clear all favorites when removing all', () => {
    service.add(mockPhotos[0]);
    service.add(mockPhotos[1]);
    service.remove(mockPhotos[0].id);
    service.remove(mockPhotos[1].id);
    expect(service.getAll().length).toBe(0);
  });

  it('should maintain data integrity across multiple operations', () => {
    service.add(mockPhotos[0]);
    service.add(mockPhotos[1]);
    service.remove(mockPhotos[0].id);
    service.add(mockPhotos[0]);

    const all = service.getAll();
    expect(all.length).toBe(2);
    expect(service.getById(mockPhotos[0].id)).toBeDefined();
    expect(service.getById(mockPhotos[1].id)).toBeDefined();
  });

  it('should return a copy of favorites array from getAll', () => {
    service.add(mockPhotos[0]);
    const favorites1 = service.getAll();
    const favorites2 = service.getAll();

    expect(favorites1).toEqual(favorites2);
    expect(favorites1).not.toBe(favorites2);
  });
});

import { TestBed } from '@angular/core/testing';
import { PhotoService } from './photo.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('PhotoService', () => {
  let service: PhotoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PhotoService]
    });
    service = TestBed.inject(PhotoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate random photos with unique ids', (done) => {
    const count = 5;
    service.getRandomPhotos(count).subscribe(photos => {
      expect(photos.length).toBe(count);
      expect(photos[0].id).toBeDefined();
      expect(photos[0].url).toContain('picsum.photos');

      const ids = photos.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(count);
      done();
    });
  });

  it('should add delay between 200-300ms', (done) => {
    const startTime = Date.now();
    service.getRandomPhotos(1).subscribe(() => {
      const elapsed = Date.now() - startTime;
      expect(elapsed).toBeGreaterThanOrEqual(200);
      expect(elapsed).toBeLessThan(400);
      done();
    });
  });

  it('should increment ids on subsequent calls', (done) => {
    service.getRandomPhotos(2).subscribe(photos1 => {
      const lastId = photos1[photos1.length - 1].id;

      service.getRandomPhotos(2).subscribe(photos2 => {
        expect(photos2[0].id).toBe(lastId + 1);
        done();
      });
    });
  });

  it('should generate correct Picsum URLs with seed', (done) => {
    service.getRandomPhotos(1).subscribe(photos => {
      expect(photos[0].url).toMatch(/https:\/\/picsum\.photos\/seed\/pic\d+\/600\/600/);
      done();
    });
  });

  it('should handle large batch requests', (done) => {
    const count = 20;
    service.getRandomPhotos(count).subscribe(photos => {
      expect(photos.length).toBe(count);
      done();
    });
  });

  it('should return observable that completes', (done) => {
    service.getRandomPhotos(1).subscribe({
      next: () => {},
      complete: () => {
        expect(true).toBe(true);
        done();
      }
    });
  });

  it('should generate photos with consistent URL format', (done) => {
    service.getRandomPhotos(3).subscribe(photos => {
      photos.forEach(photo => {
        expect(photo.url).toContain('picsum.photos');
        expect(photo.url).toContain('600/600');
        expect(photo.id).toBeGreaterThan(0);
      });
      done();
    });
  });
});

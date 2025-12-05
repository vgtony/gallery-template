import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoCardComponent } from './photo-card.component';
import { Photo } from '../../models/photo.model';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('PhotoCardComponent', () => {
  let component: PhotoCardComponent;
  let fixture: ComponentFixture<PhotoCardComponent>;

  const mockPhoto: Photo = { id: 1, url: 'https://picsum.photos/200/300?random=1' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PhotoCardComponent],
      schemas: [NO_ERRORS_SCHEMA]
    });
    fixture = TestBed.createComponent(PhotoCardComponent);
    component = fixture.componentInstance;
    component.photo = mockPhoto;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display photo with correct url', () => {
    component.photo = mockPhoto;
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img');
    expect(img.src).toContain(mockPhoto.url);
  });

  it('should emit click event when clicked', () => {
    spyOn(component.click, 'emit');
    const card = fixture.nativeElement.querySelector('.photo-card');
    card.click();
    expect(component.click.emit).toHaveBeenCalledWith(mockPhoto);
  });

  it('should have cursor pointer style', () => {
    const card = fixture.nativeElement.querySelector('.photo-card');
    const styles = window.getComputedStyle(card);
    expect(styles.cursor).toBe('pointer');
  });

  it('should display image with alt text', () => {
    const img = fixture.nativeElement.querySelector('img');
    expect(img.alt).toBe('Random photo');
  });

  it('should update when photo input changes', () => {
    const newPhoto: Photo = { id: 2, url: 'https://picsum.photos/200/300?random=2' };
    component.photo = newPhoto;
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img');
    expect(img.src).toContain(newPhoto.url);
  });
});


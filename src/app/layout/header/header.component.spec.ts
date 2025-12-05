import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { RouterTestingModule } from '@angular/router/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeaderComponent],
      imports: [RouterTestingModule],
      schemas: [NO_ERRORS_SCHEMA]
    });
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have Photos and Favorites buttons', () => {
    const compiled = fixture.nativeElement;
    const buttons = compiled.querySelectorAll('button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent.trim()).toBe('Photos');
    expect(buttons[1].textContent.trim()).toBe('Favorites');
  });

  it('should have routerLink to / for Photos button', () => {
    const compiled = fixture.nativeElement;
    const photosButton = compiled.querySelectorAll('button')[0];
    expect(photosButton.getAttribute('ng-reflect-router-link')).toBe('/');
  });

  it('should have routerLink to /favorites for Favorites button', () => {
    const compiled = fixture.nativeElement;
    const favoritesButton = compiled.querySelectorAll('button')[1];
    expect(favoritesButton.getAttribute('ng-reflect-router-link')).toBe('/favorites');
  });

  it('should display Material toolbar', () => {
    const toolbar = fixture.nativeElement.querySelector('mat-toolbar');
    expect(toolbar).toBeTruthy();
  });

  it('should have centered button group', () => {
    const container = fixture.nativeElement.querySelector('.header-container');
    expect(container).toBeTruthy();
    const styles = window.getComputedStyle(container);
    expect(styles.display).toBe('flex');
    expect(styles.justifyContent).toContain('center');
  });
});


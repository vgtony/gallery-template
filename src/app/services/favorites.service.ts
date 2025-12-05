import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Photo } from '../models/photo.model';

const STORAGE_KEY = 'favorite-photos';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private favorites: Photo[] = [];
  private favorites$ = new BehaviorSubject<Photo[]>([]);

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      this.favorites = JSON.parse(stored);
      this.favorites$.next(this.favorites);
    }
  }

  get favoritesStream() {
    return this.favorites$.asObservable();
  }

  getAll(): Photo[] {
    return [...this.favorites];
  }

  getById(id: number): Photo | undefined {
    return this.favorites.find(p => p.id === id);
  }

  add(photo: Photo): void {
    if (!this.getById(photo.id)) {
      this.favorites.push(photo);
      this.persist();
    }
  }

  remove(id: number): void {
    this.favorites = this.favorites.filter(p => p.id !== id);
    this.persist();
  }

  private persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.favorites));
    this.favorites$.next([...this.favorites]);
  }
}

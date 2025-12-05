import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { Photo } from '../models/photo.model';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  private nextId = 1;

  constructor(private http: HttpClient) {}

  getRandomPhotos(count: number): Observable<Photo[]> {
    const delayMs = 200 + Math.floor(Math.random() * 100);

    const requests: Photo[] = [];
    for (let i = 0; i < count; i++) {
      const id = this.nextId++;
      const url = `https://picsum.photos/seed/pic${id}/600/600`;
      requests.push({ id, url });
    }
    return of(requests).pipe(delay(delayMs));
  }
}

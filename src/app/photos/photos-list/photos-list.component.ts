import { Component, HostListener, OnInit } from '@angular/core';
import { PhotoService } from '../../services/photo.service';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-photos-list',
  templateUrl: './photos-list.component.html',
  styleUrls: ['./photos-list.component.scss']
})
export class PhotosListComponent implements OnInit {
  photos: Photo[] = [];
  loading = false;
  batchSize = 9;

  constructor(
    private photoService: PhotoService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.loadMore();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.loading) {
      return;
    }

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;

    if (scrollTop + clientHeight >= scrollHeight) {
      this.loadMore();
    }
  }

  loadMore() {
    this.loading = true;
    this.photoService.getRandomPhotos(this.batchSize).subscribe({
      next: photos => {
        this.photos = [...this.photos, ...photos];
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  addToFavorites(photo: Photo) {
    this.favoritesService.add(photo);
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-favorites-list',
  templateUrl: './favorites-list.component.html',
  styleUrls: ['./favorites-list.component.scss']
})
export class FavoritesListComponent implements OnInit, OnDestroy {
  favorites: Photo[] = [];
  private subscription?: Subscription;

  constructor(
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscription = this.favoritesService.favoritesStream.subscribe(
      favorites => this.favorites = favorites
    );
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  openDetail(photo: Photo) {
    this.router.navigate(['/photos', photo.id]);
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-photo-detail',
  templateUrl: './photo-detail.component.html',
  styleUrls: ['./photo-detail.component.scss']
})
export class PhotoDetailComponent implements OnInit {
  photo?: Photo;

  constructor(
    private route: ActivatedRoute,
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.photo = this.favoritesService.getById(id);
  }

  removeAndBack() {
    if (this.photo) {
      this.favoritesService.remove(this.photo.id);
    }
    this.router.navigate(['/favorites']);
  }
}

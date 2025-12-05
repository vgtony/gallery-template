import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-photo-card',
  templateUrl: './photo-card.component.html',
  styleUrls: ['./photo-card.component.scss']
})
export class PhotoCardComponent {
  @Input() photo!: Photo;
  @Output() click = new EventEmitter<Photo>();
}

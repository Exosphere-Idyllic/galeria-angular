import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Image } from '../../models/image';

@Component({
  selector: 'app-image-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-card.html',
  styleUrl: './image-card.css',
})
export class ImageCard {
  @Input({ required: true }) image!: Image;
  @Output() deleteEvent = new EventEmitter<string>();

  onDelete() {
    this.deleteEvent.emit(this.image.id);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ImageCard } from '../image-card/image-card';
import { Image } from '../../models/image';

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule, ImageCard],
  templateUrl: './image-gallery.html',
  styleUrl: './image-gallery.css',
})
export class ImageGallery {
  images: Image[] = [
    {
      id: '1',
      title: 'Bosque Pastel',
      url: 'https://images.unsplash.com/photo-1503437313881-503a91226402?auto=format&fit=crop&q=80&w=800',
      description: 'Ejemplo de vista con luz tenue.'
    },
    {
      id: '2',
      title: 'Lago Sereno',
      url: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&q=80&w=800',
      description: 'Atardecer reflejado en el agua.'
    }
  ];

  newImage: Partial<Image> = { title: '', url: '', description: '' };

  addImage() {
    if (this.newImage.title && this.newImage.url) {
      const added: Image = {
        id: Date.now().toString(),
        title: this.newImage.title,
        url: this.newImage.url,
        description: this.newImage.description
      };
      // Prepend to show at the top/beginning
      this.images.unshift(added);
      this.newImage = { title: '', url: '', description: '' };
    }
  }

  deleteImage(id: string) {
    this.images = this.images.filter((img) => img.id !== id);
  }
}

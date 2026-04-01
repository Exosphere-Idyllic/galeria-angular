import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ImageGallery } from './components/image-gallery/image-gallery';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ImageGallery],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('galeria-angular');
}

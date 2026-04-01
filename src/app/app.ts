import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ImageGallery } from './components/image-gallery/image-gallery';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ImageGallery, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('galeria-angular');
}

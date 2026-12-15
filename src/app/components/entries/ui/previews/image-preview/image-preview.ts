import { Component, input, signal } from '@angular/core';
import { ImageEntry } from '../../../model/model';

@Component({
  selector: 'app-image-preview',
  template: `
    @if (failed()) {
      <span class="fallback">Image not available</span>
    } @else {
      <img [src]="entry().url" [alt]="entry().alt" loading="lazy" (error)="failed.set(true)" />
    }
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    img
    { display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: inherit;
    }
    .fallback {
      display: grid;
      place-items: center;
      height: 100%;
      padding: var(--space-1);
      font-size: 0.75rem;
      text-align: center;
    }
  `,
})
export class ImagePreview {
  readonly entry = input.required<ImageEntry>();
  protected readonly failed = signal(false);
}

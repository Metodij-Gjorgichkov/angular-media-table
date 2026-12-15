import { Component, input } from '@angular/core';
import { TextEntry } from '../../../model/model';

@Component({
  selector: 'app-text-preview',
  template: `<p>{{ entry().body }}</p>`,
  styles: `
    :host {
      display: block;
    }

    p {
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `,
})
export class TextPreview {
  readonly entry = input.required<TextEntry>();
}

import { Component, computed, input } from '@angular/core';
import { FileEntry } from '../../../model/model';

@Component({
  selector: 'app-file-preview',
  template: `
    <a [href]="entry().url" [attr.download]="entry().fileName">
      <span class="ext">{{ extension() }}</span>
    </a>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    a {
      display: grid;
      place-items: center;
      height: 100%;
      color: inherit;
      text-decoration: none;
    }
    .ext {
      padding: var(--space-1) var(--space-2);
      border: 1px solid #c4c6d0;
      border-radius: var(--space-1);
      font-weight: 600;
    }
  `,
})
export class FilePreview {
  readonly entry = input.required<FileEntry>();
  protected readonly extension = computed(() => this.entry().fileName.split('.').pop()?.toUpperCase() ?? 'FILE');
}

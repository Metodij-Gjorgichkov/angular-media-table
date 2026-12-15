import { Component, input } from '@angular/core';
import { Entry } from '../../../model/model';
import { FilePreview } from '../file-preview/file-preview';
import { ImagePreview } from '../image-preview/image-preview';
import { TextPreview } from '../text-preview/text-preview';
import { VideoPreview } from '../video-preview/video-preview';

@Component({
  selector: 'app-entry-preview',
  imports: [ImagePreview, VideoPreview, TextPreview, FilePreview],
  templateUrl: './entry-preview.html',
  styleUrl: './entry-preview.css',
})
export class EntryPreview {
  readonly entry = input.required<Entry>();
}

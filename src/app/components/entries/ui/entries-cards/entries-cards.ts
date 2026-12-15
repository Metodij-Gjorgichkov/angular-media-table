import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Entry } from '../../model/model';
import { EntryPreview } from '../previews/entry-preview/entry-preview';
import { TextPreview } from '../previews/text-preview/text-preview';

@Component({
  imports: [DatePipe, EntryPreview, TextPreview],
  selector: 'app-entries-cards',
  styleUrl: './entries-cards.css',
  templateUrl: './entries-cards.html',
})
export class EntriesCards {
  readonly entries = input.required<Entry[]>();
}

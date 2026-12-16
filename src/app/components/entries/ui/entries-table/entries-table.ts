import { Component, input } from '@angular/core';
import { Entry } from '../../model/model';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { EntryPreview } from '../previews/entry-preview/entry-preview';

@Component({
  imports: [MatTableModule, DatePipe, EntryPreview],
  selector: 'app-entries-table',
  styleUrl: './entries-table.css',
  templateUrl: './entries-table.html',
})
export class EntriesTable {
  readonly entries = input.required<Entry[]>();

  protected readonly displayedColumns = ['title', 'preview', 'kind', 'owner', 'updatedAt'];
}

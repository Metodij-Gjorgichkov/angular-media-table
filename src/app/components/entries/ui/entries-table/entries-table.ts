import { Component, input } from '@angular/core';
import { Entry } from '../../model/model';

@Component({
  imports: [],
  selector: 'app-entries-table',
  styleUrl: './entries-table.css',
  templateUrl: './entries-table.html',
})
export class EntriesTable {
  readonly entries = input.required<Entry[]>();
}

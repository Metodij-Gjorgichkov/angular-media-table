import { Component, inject } from '@angular/core';
import { StoreService } from './store/store.service';
import { EntriesTable } from './ui/entries-table/entries-table';

@Component({
  imports: [EntriesTable],
  selector: 'app-entries',
  styleUrl: './entries.css',
  templateUrl: './entries.html',
})
export class Entries {
  protected readonly store = inject(StoreService);

  constructor() {
    this.store.load();
  }
}

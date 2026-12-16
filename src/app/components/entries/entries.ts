import { Component, inject } from '@angular/core';
import { StoreService } from './store/store.service';
import { EntriesTable } from './ui/entries-table/entries-table';
import { EntriesCards } from './ui/entries-cards/entries-cards';
import { EntriesSearch } from './ui/entries-search/entries-search';
import { LayoutService } from '../../core/layout/layout.service';
import { EntriesDateDropdown } from './ui/entries-date-dropdown/entries-date-dropdown';
import { DateSort } from './model/model';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';

@Component({
  imports: [EntriesTable, EntriesCards, EntriesSearch, EntriesDateDropdown, LoadingSpinner],
  selector: 'app-entries',
  styleUrl: './entries.css',
  templateUrl: './entries.html',
})
export class Entries {
  protected readonly store = inject(StoreService);
  protected readonly layout = inject(LayoutService);

  protected onSearch(query: string): void {
    this.store.filterBy(query);
  }
  protected onSort(sort: DateSort): void {
    this.store.sortBy(sort);
  }

  constructor() {
    this.store.load();
  }
}

import { computed, inject, Service, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { ApiService } from '../api/api.service';
import { DateSort, Entry } from '../model/model';
import { ErrorToastService } from '../../../core/errors/error-toast.service';

@Service()
export class StoreService {
  private readonly api = inject(ApiService);
  private readonly errorToast = inject(ErrorToastService);

  private readonly _entries = signal<Entry[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);
  private readonly _query = signal<string>('');
  private readonly _sort = signal<DateSort>('newest');

  private request?: Subscription;

  readonly entries = this._entries.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly query = this._query.asReadonly();
  readonly sort = this._sort.asReadonly();

  /** Nothing to show, and no search is active: there are no entries at all. */
  readonly isEmpty = computed(
    () => !this._loading() && !this._error() && !this._query() && this._entries().length === 0,
  );
  /** A search is active but found nothing. */
  readonly noResults = computed(
    () => !this._loading() && !this._error() && !!this._query() && this._entries().length === 0,
  );

  load(): void {
    this.request?.unsubscribe();

    this._loading.set(true);
    this._error.set(null);

    this.request = this.api.getEntries(this._query(), this._sort()).subscribe({
      next: (entries) => {
        this._entries.set(entries);
        this._loading.set(false);
      },
      error: (err) => {
        this._error.set('Entries could not be loaded. Try again.');
        this.errorToast.show(err);
        this._loading.set(false);
      },
    });
  }

  filterBy(query: string): void {
    this._query.set(query);
    this.load();
  }

  sortBy(sort: DateSort): void {
    this._sort.set(sort);
    this.load();
  }
}

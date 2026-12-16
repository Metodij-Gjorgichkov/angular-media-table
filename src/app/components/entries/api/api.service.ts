import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { DateSort, Entry } from '../model/model';

@Service()
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/entries`;

  getEntries(query: string, sort: DateSort): Observable<Entry[]> {
    let params = new HttpParams();

    if (query) {
      const where = {
        or: [{ title: { contains: query } }, { owner: { contains: query } }],
      };
      params = params.set('_where', JSON.stringify(where));
    }

    if (sort) {
      // json-server v1: `_sort=field` ascending, `_sort=-field` descending.
      params = params.set('_sort', sort === 'newest' ? '-updatedAt' : 'updatedAt');
    }

    return this.http.get<Entry[]>(this.baseUrl, { params });
  }
}

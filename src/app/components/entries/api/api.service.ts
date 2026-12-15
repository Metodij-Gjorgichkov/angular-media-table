import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { Entry } from '../model/model';

@Service()
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/entries`;

  getAll(): Observable<Entry[]> {
    return this.http.get<Entry[]>(this.baseUrl);
  }

  filter(query: string): Observable<Entry[]> {
    const where = {
      or: [{ title: { contains: query } }, { owner: { contains: query } }],
    };
    const params = new HttpParams().set('_where', JSON.stringify(where));
    return this.http.get<Entry[]>(this.baseUrl, { params });
  }
}

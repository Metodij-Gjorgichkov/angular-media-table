import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { Entry } from '../model/model';

@Service()
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/entries`;

  getAll(): Observable<Entry[]> {
      return this.http.get<Entry[]>(this.baseUrl)
  }
}

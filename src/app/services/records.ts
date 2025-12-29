import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Record } from '../models/record';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class RecordsService {

  private apiUrl = 'http://localhost:3000/records';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.auth.getToken()}`
    });
  }

  getRecords(): Observable<Record[]> {
    return this.http.get<Record[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  addRecord(record: Record): Observable<Record> {
    return this.http.post<Record>(this.apiUrl, record, {
      headers: this.getHeaders()
    });
  }

  updateRecord(id: number, record: Record): Observable<Record> {
    return this.http.put<Record>(`${this.apiUrl}/${id}`, record, {
      headers: this.getHeaders()
    });
  }

  deleteRecord(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders()
    });
  }
}

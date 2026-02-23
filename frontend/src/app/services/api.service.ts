import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/menu';

  constructor(private http: HttpClient) { }

  getMenu(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getMenuItem(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  searchMenu(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search?q=${query}`);
  }

  createMenuItem(item: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, item);
  }

  updateMenuItem(id: string, item: any): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, item);
  }

  deleteMenuItem(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}

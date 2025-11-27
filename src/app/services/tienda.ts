import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Tienda {
  private apiUrl = 'http://localhost:9090/api/v1/tiendas';

  constructor(private http: HttpClient) { }

  getAllTiendas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  
}

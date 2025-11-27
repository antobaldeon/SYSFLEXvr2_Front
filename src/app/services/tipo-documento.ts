import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TipoDocumento {
  private apiUrl = 'http://localhost:9090/api/v1/tipo-documento';

  constructor(private http: HttpClient) { }

  getAllTiposDocumento(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}

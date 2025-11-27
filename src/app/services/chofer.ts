import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Chofer } from '../models/chofer';

@Injectable({
  providedIn: 'root'
})
export class ChoferService {
  private apiUrl = 'http://localhost:9090/api/v1/choferes';

  constructor(private http: HttpClient) { }

  getChoferesDisponibles(): Observable<Chofer[]> {
    return this.http.get<Chofer[]>(`${this.apiUrl}/disponibles`);
  }
}
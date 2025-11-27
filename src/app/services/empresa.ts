import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empresa } from '../models/empresa';

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {
  private apiUrl = 'http://localhost:9090/api/v1/empresas';

  constructor(private http: HttpClient) { }

  getAllEmpresas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Carga {
  private apiUrl = 'http://localhost:9090/api/v1/detalles';

  constructor(private http: HttpClient) { }

  registrarCarga(cargaRequest: any): Observable<any> {
    return this.http.post(this.apiUrl, cargaRequest);
  }

  actualizarCarga(servicioVehiculoId: number, cargaRequest: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${servicioVehiculoId}`, cargaRequest);
  }

  eliminarCarga(servicioVehiculoId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${servicioVehiculoId}`);
  }

  getCargaByServicioVehiculoId(servicioVehiculoId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${servicioVehiculoId}`);
  }
}

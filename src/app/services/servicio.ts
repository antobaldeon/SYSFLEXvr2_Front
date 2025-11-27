import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Servicio, CrearServicioRequest, ActualizarServicioRequest } from '../models/servicio';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  private apiUrl = 'http://localhost:9090/api/v1/servicios';

  constructor(private http: HttpClient) { }

  getAllServicios(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(this.apiUrl);
  }

  getServicioById(id: number): Observable<Servicio> {
    return this.http.get<Servicio>(`${this.apiUrl}/${id}`);
  }

  getServicioByCodigo(codigo: string): Observable<Servicio> {
    return this.http.get<Servicio>(`${this.apiUrl}/codigo/${codigo}`);
  }

  buscarServiciosByCodigo(codigo: string): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(`${this.apiUrl}/buscar/codigo/${codigo}`);
  }

  buscarServiciosByPlaca(placa: string): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(`${this.apiUrl}/buscar/placa/${placa}`);
  }

  crearServicio(servicio: CrearServicioRequest): Observable<Servicio> {
    return this.http.post<Servicio>(this.apiUrl, servicio);
  }

  actualizarServicio(id: number, servicio: ActualizarServicioRequest): Observable<Servicio> {
    return this.http.put<Servicio>(`${this.apiUrl}/${id}`, servicio);
  }

  eliminarServicio(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

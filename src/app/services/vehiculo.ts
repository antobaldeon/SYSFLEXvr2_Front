import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { Vehiculo } from '../models/vehiculo';

@Injectable({
  providedIn: 'root'
})
export class VehiculoService {
  private apiUrl = 'http://localhost:9090/api/v1/vehiculos';

  constructor(private http: HttpClient) { }

  getVehiculosDisponibles(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(`${this.apiUrl}/disponibles`);
  }
   // Listar todos los proveedores
  getAll(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(this.apiUrl);
  }

  // Buscar proveedor por ID
  getById(id: number): Observable<Vehiculo> {
    return this.http.get<Vehiculo>(`${this.apiUrl}/${id}`);
  }

  // Crear nuevo proveedor (con referencia a tipo)
  create(vehiculo: Vehiculo): Observable<Vehiculo> {
    return this.http.post<Vehiculo>(this.apiUrl, vehiculo);
  }

  // Actualizar proveedor
  update(id: number, vehiculo: Vehiculo): Observable<Vehiculo> {
    return this.http.put<Vehiculo>(`${this.apiUrl}/${id}`, vehiculo);
  }

  // Eliminar proveedor
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Obtener proveedores por tipo
  getByTipo(tipoId: number): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(`${this.apiUrl}/tipo/${tipoId}`);
  }

  actualizarEstado(idVehiculo: number, estadoId: number) {
  return this.http.put(
    `${this.apiUrl}/${idVehiculo}/estado?estadoId=${estadoId}`,
    {}
  );
  }
  private refrescar$ = new Subject<void>();

refrescarVehiculos() {
  return this.refrescar$.asObservable();
}

emitirRefresh() {
  this.refrescar$.next();
}

}

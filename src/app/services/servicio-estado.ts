import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServicioEstado {
  private empresaSeleccionada: any = null;
  private vehiculosSeleccionados: any[] = [];

  setVehiculosSeleccionados(vehiculos: any[]): void {
    this.vehiculosSeleccionados = vehiculos;
  }

  getVehiculosSeleccionados(): any[] {
    return this.vehiculosSeleccionados;
  }

  setEmpresaSeleccionada(empresaData: any): void {
    this.empresaSeleccionada = empresaData;
  }

  getEmpresaSeleccionada(): any {
    return this.empresaSeleccionada;
  }

  clearAll(): void {
    this.empresaSeleccionada = null;
    this.vehiculosSeleccionados = [];
  }

  clearEmpresaSeleccionada(): void {
    this.empresaSeleccionada = null;
  }

  clearVehiculosSeleccionados(): void {
    this.vehiculosSeleccionados = [];
  }
}

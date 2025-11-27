export interface Servicio {
  id: number;
  codigo: string;
  empresaId: number;
  empresaNombre: string;
  estadoId: number;
  estadoNombre: string;
  fecha: string;
  vehiculosAsignados: ServicioVehiculo[];
}


export interface ServicioVehiculo {
    id: number;
  servicioId: number;
  vehiculoId: number;
  vehiculoPlaca: string;
  choferId: number;
  choferNombreCompleto: string;
  almacenId: number;
  almacenNombre: string;
  volumenT: number;
  estadoId: number;
  estadoNombre: string;
}


export interface CrearServicioRequest {
    empresaId: number;
  fecha: string;
  vehiculosAsignados: VehiculoAsignacionRequest[];
}

export interface VehiculoAsignacionRequest {
  vehiculoId: number;
  choferId: number;
  almacenId: number;
}


export interface ActualizarServicioRequest {
  empresaId: number;
  fecha: string;
  vehiculosAsignados: VehiculoAsignacionRequest[];
}
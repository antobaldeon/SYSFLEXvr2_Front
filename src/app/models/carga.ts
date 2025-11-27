export interface RegistrarCargaRequest {
  servicioVehiculoId: number;
  detalles: DetalleCargaRequest[];
}

export interface DetalleCargaRequest {
  tiendaId: number;
  volumen: number;
  documentos: DocumentoDetalleRequest[];
}

export interface DocumentoDetalleRequest {
  tipoDocumentoId: number;
  observacion?: string;
}

export interface Tienda {
  id: number;
  razonSocial: string;
  ruc: string;
  direccion: string;
  telefono: string;
  estadoId: number;
  vhInicio?: string;    // Posibles nombres alternativos
  vhFin?: string;
  vh_inicio?: string;   // snake_case
  vh_fin?: string;      // snake_case  
  horarioInicio?: string;
  horarioFin?: string;
}

export interface TipoDocumento {
  id: number;
  tipo: string;
}

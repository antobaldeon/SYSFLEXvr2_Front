import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Carga } from '../../../services/carga';
import { Tienda } from '../../../services/tienda';
import { TipoDocumento } from '../../../services/tipo-documento';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-carga-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, Sidebar],
  templateUrl: './carga-form.html',
  styleUrl: './carga-form.css',
})
export class CargaForm implements OnInit{
  servicioVehiculoId: number = 0;
  detalles: any[] = [];
  tiendas: any[] = [];
  tiposDocumento: any[] = [];
  loading = false;

  tiendaSeleccionada: number | null = null;
  volumenSeleccionado: number | null = null;
  observacionesSeleccionadas: string = '';
  documentosSeleccionados: number[] = [];
  observacionesPorDocumento: { [key: number]: string } = {};

  

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cargaService: Carga,
    private tiendaService: Tienda,
    private tipoDocumentoService: TipoDocumento
  ) {}

  ngOnInit(): void {
    this.servicioVehiculoId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarDatos();
  }


  getTipoDocumentoNombre(tipoDocumentoId: number): string {
  const tipoDoc = this.tiposDocumento.find(td => td.id === tipoDocumentoId);
  return tipoDoc ? tipoDoc.tipo : 'Documento';
}




onTiendaChange(event: any): void {
  const tiendaId = event.target.value;
  this.tiendaSeleccionada = tiendaId ? Number(tiendaId) : null;
  console.log('Tienda seleccionada ID:', this.tiendaSeleccionada);
  console.log('Tienda completa:', this.getTiendaSeleccionadaCompleta());
}


  cargarDatos(): void {
    
    this.loading = true;

    this.tiendaService.getAllTiendas().subscribe({
      next: (data) => {
        this.tiendas = data;
      },
      error: (error) => {
        console.error('Error al cargar tiendas:', error);
        alert('Error al cargar tiendas');
      }
    });

    this.tipoDocumentoService.getAllTiposDocumento().subscribe({
      next: (data) => {
        this.tiposDocumento = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar tipos de documento:', error);
        this.loading = false;
      }
    });
  }

  // Método para manejar checkboxes de documentos
  onDocumentoChange(tipoDocumentoId: number, event: any): void {
  const isChecked = event.target.checked;
  
  if (isChecked) {
    this.documentosSeleccionados.push(tipoDocumentoId);
    // Inicializar observación vacía para este documento
    this.observacionesPorDocumento[tipoDocumentoId] = '';
  } else {
    const index = this.documentosSeleccionados.indexOf(tipoDocumentoId);
    if (index > -1) {
      this.documentosSeleccionados.splice(index, 1);
      // Eliminar observación de este documento
      delete this.observacionesPorDocumento[tipoDocumentoId];
    }
  }
}

  // Método para agregar detalle a la lista
  agregarDetalleALista(): void {
  if (!this.tiendaSeleccionada || !this.volumenSeleccionado) {
    alert('Debe seleccionar una tienda y especificar el volumen');
    return;
  }

  // Asegurar que sean números
  const tiendaId = Number(this.tiendaSeleccionada);
  const volumen = parseFloat(this.volumenSeleccionado.toString());

  if (isNaN(tiendaId) || isNaN(volumen)) {
    alert('Error en los datos ingresados');
    return;
  }

  // Crear array de documentos con sus observaciones individuales
  const documentosDetalle = this.documentosSeleccionados.map(docId => {
    return {
      tipoDocumentoId: Number(docId),
      observacion: this.observacionesPorDocumento[docId] || ''  // Observación específica para cada documento
    };
  });

  this.detalles.push({
    tiendaId: tiendaId,
    volumen: volumen,
    documentos: documentosDetalle
  });

  console.log('Detalle agregado:', this.detalles[this.detalles.length - 1]);
  
  this.resetearFormulario();
}

  // Resetear formulario
  resetearFormulario(): void {
  this.tiendaSeleccionada = null;
  this.volumenSeleccionado = null;
  this.documentosSeleccionados = [];
  this.observacionesPorDocumento = {};  // Limpiar también las observaciones
}

  // Métodos para obtener información de tienda seleccionada
  getTiendaHorarioInicio(): string {
    if (!this.tiendaSeleccionada) return '';
    const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
    return tienda ? tienda.vhInicio || '' : '';
  }

  getTiendaHorarioFin(): string {
    if (!this.tiendaSeleccionada) return '';
    const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
    return tienda ? tienda.vhFin || '' : '';
  }

  getTiendaDireccionSeleccionada(): string {
    if (!this.tiendaSeleccionada) return '';
    const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
    return tienda ? tienda.direccion || '' : '';
  }



// Métodos para la tienda seleccionada
getVhInicio(): string {
  if (!this.tiendaSeleccionada) return '';
  const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
  if (!tienda) return '';
  
  // Prueba diferentes nombres de campos
  return tienda.vhInicio || tienda.vh_inicio || tienda.horarioInicio || 'No disponible';
}

getVhFin(): string {
  if (!this.tiendaSeleccionada) return '';
  const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
  if (!tienda) return '';
  
  return tienda.vhFin || tienda.vh_fin || tienda.horarioFin || 'No disponible';
}

getDireccionSeleccionada(): string {
  if (!this.tiendaSeleccionada) return '';
  const tienda = this.tiendas.find(t => t.id === this.tiendaSeleccionada);
  return tienda ? tienda.direccion || 'No disponible' : '';
}

// Métodos para detalles en la tabla
getVhInicioDetalle(tiendaId: number): string {
  const tienda = this.tiendas.find(t => t.id === tiendaId);
  if (!tienda) return '';
  return tienda.vhInicio || tienda.vh_inicio || tienda.horarioInicio || 'No disponible';
}

getVhFinDetalle(tiendaId: number): string {
  const tienda = this.tiendas.find(t => t.id === tiendaId);
  if (!tienda) return '';
  return tienda.vhFin || tienda.vh_fin || tienda.horarioFin || 'No disponible';
}



getTiendaSeleccionadaCompleta(): any {
  if (!this.tiendaSeleccionada) return null;
  return this.tiendas.find(t => t.id === this.tiendaSeleccionada);
}


  agregarDetalle(): void {
    this.detalles.push({
      tiendaId: null,
      volumen: null,
      documentos: []
    });
  }

  eliminarDetalle(index: number): void {
    this.detalles.splice(index, 1);
  }

  agregarDocumento(detalleIndex: number): void {
    this.detalles[detalleIndex].documentos.push({
      tipoDocumentoId: null,
      observacion: ''
    });
  }

  eliminarDocumento(detalleIndex: number, docIndex: number): void {
    this.detalles[detalleIndex].documentos.splice(docIndex, 1);
  }

  getTiendaNombre(tiendaId: number): string {
    const tienda = this.tiendas.find(t => t.id === tiendaId);
    return tienda ? tienda.razonSocial : '';
  }

  getTiendaDireccion(tiendaId: number): string {
    const tienda = this.tiendas.find(t => t.id === tiendaId);
    return tienda ? tienda.direccion : '';
  }

  getTiendaHorarios(tiendaId: number): string {
    const tienda = this.tiendas.find(t => t.id === tiendaId);
    return tienda ? `${tienda.vhInicio} - ${tienda.vhFin}` : '';
  }

  getTiendaHorarioInicioDetalle(tiendaId: number): string {
    const tienda = this.tiendas.find(t => t.id === tiendaId);
    return tienda ? tienda.vhInicio || '' : '';
  }

  getTiendaHorarioFinDetalle(tiendaId: number): string {
    const tienda = this.tiendas.find(t => t.id === tiendaId);
    return tienda ? tienda.vhFin || '' : '';
  }


  registrarCarga(): void {
    if (this.detalles.length === 0) {
      alert('Debe agregar al menos un detalle');
      return;
    }

    const detallesInvalidos = this.detalles.filter(d => !d.tiendaId || !d.volumen);
    if (detallesInvalidos.length > 0) {
      alert('Todos los detalles deben tener tienda y volumen asignados');
      return;
    }

    this.loading = true;

    const cargaRequest = {
      servicioVehiculoId: this.servicioVehiculoId,
      detalles: this.detalles
    };

    this.cargaService.registrarCarga(cargaRequest).subscribe({
      next: (response) => {
        this.loading = false;
        alert('Carga registrada correctamente');
        this.router.navigate(['/carga']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Error al registrar carga:', error);
        alert('Error al registrar carga: ' + (error.error?.error || error.message));
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/carga']);
  }

  calcularVolumenTotal(): number {
    return this.detalles.reduce((total, detalle) => total + (detalle.volumen || 0), 0);
  }

}

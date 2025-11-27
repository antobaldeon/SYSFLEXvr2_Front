import { Component, OnInit } from '@angular/core';
import { Vehiculo } from '../../../models/vehiculo';
import { Chofer } from '../../../models/chofer';
import { Almacen } from '../../../models/almacen';
import { VehiculoService } from '../../../services/vehiculo';
import { ChoferService } from '../../../services/chofer';
import { AlmacenService } from '../../../services/almacen';
import { ServicioService } from '../../../services/servicio';
import { ServicioEstado } from '../../../services/servicio-estado';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-servicio-vehiculos',
  imports: [Sidebar, CommonModule, ReactiveFormsModule],
  templateUrl: './servicio-vehiculos.html',
  styleUrl: './servicio-vehiculos.css',
})
export class ServicioVehiculos implements OnInit{
  vehiculosDisponibles: Vehiculo[] = [];
  choferesDisponibles: Chofer[] = [];
  almacenes: Almacen[] = [];
  vehiculosSeleccionados: any[] = [];
  loading = false;

  constructor(
    private vehiculoService: VehiculoService,
    private choferService: ChoferService,
    private almacenService: AlmacenService,
    private servicioService: ServicioService,
    private servicioState: ServicioEstado,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.loading = true;

    // Cargar vehículos disponibles
    this.vehiculoService.getVehiculosDisponibles().subscribe({
      next: (vehiculos) => {
        console.log('Vehículos recibidos:', vehiculos);
        this.vehiculosDisponibles = vehiculos;
      },
      error: (error) => {
        console.error('Error al cargar vehículos:', error);
        alert('Error al cargar vehículos disponibles');
      }
    });

    // Cargar choferes disponibles
    this.choferService.getChoferesDisponibles().subscribe({
      next: (choferes) => {
        console.log('Choferes recibidos:', choferes);
        this.choferesDisponibles = choferes;
      },
      error: (error) => {
        console.error('Error al cargar choferes:', error);
        alert('Error al cargar choferes disponibles');
      }
    });

    // Cargar almacenes
    this.almacenService.getAllAlmacenes().subscribe({
      next: (almacenes) => {
        console.log('Almacenes recibidos:', almacenes);
        this.almacenes = almacenes;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar almacenes:', error);
        this.loading = false;
        alert('Error al cargar almacenes');
      }
    });
  }

  seleccionarVehiculo(vehiculo: Vehiculo): void {
    // Verificar si ya está seleccionado
    if (this.vehiculosSeleccionados.find(v => v.vehiculoId === vehiculo.id)) {
      alert('Este vehículo ya está seleccionado');
      return;
    }

    // Agregar a la lista de seleccionados
    this.vehiculosSeleccionados.push({
      vehiculoId: vehiculo.id,
      vehiculoPlaca: vehiculo.placa,
      vehiculoModelo: vehiculo.modelo,
      vehiculoCapacidad: vehiculo.capacidad,
      choferId: null,
      almacenId: null
    });
  }

  eliminarVehiculo(index: number): void {
    this.vehiculosSeleccionados.splice(index, 1);
  }

  guardarServicio(): void {
    // Validar que todos los vehículos tengan chofer y almacén
    const incompletos = this.vehiculosSeleccionados.filter(v => !v.choferId || !v.almacenId);
    if (incompletos.length > 0) {
      alert('Todos los vehículos deben tener chofer y almacén asignados');
      return;
    }

    if (this.vehiculosSeleccionados.length === 0) {
      alert('Debe seleccionar al menos un vehículo');
      return;
    }

    this.loading = true;

    // Obtener datos de empresa del estado
    const empresaData = this.servicioState.getEmpresaSeleccionada();
    if (!empresaData) {
      alert('Error: No se encontraron datos de empresa');
      this.router.navigate(['/servicios/empresa']);
      return;
    }

    // Preparar request
    const servicioRequest = {
      empresaId: empresaData.empresaId,
      fecha: empresaData.fecha,
      vehiculosAsignados: this.vehiculosSeleccionados.map(v => ({
        vehiculoId: v.vehiculoId,
        choferId: v.choferId,
        almacenId: v.almacenId
      }))
    };

    // Crear servicio
    this.servicioService.crearServicio(servicioRequest).subscribe({
      next: (servicio) => {
        this.loading = false;
        alert('Servicio creado correctamente');
        this.servicioState.clearEmpresaSeleccionada();
        this.router.navigate(['/servicios']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Error al crear servicio:', error);
        alert('Error al crear servicio: ' + (error.error?.error || error.message));
      }
    });
  }

  cancelar(): void {
    this.servicioState.clearEmpresaSeleccionada();
    this.router.navigate(['/servicios/empresa']);
  }

  isVehiculoSeleccionado(vehiculo: Vehiculo): boolean {
  return this.vehiculosSeleccionados.some(v => v.vehiculoId === vehiculo.id);
}
puedeGuardar(): boolean {
    return this.vehiculosSeleccionados.length > 0 && 
           this.vehiculosSeleccionados.every(v => v.choferId && v.almacenId);
  }

  onChoferChange(index: number, choferId: string): void {
  // Convertir a número y actualizar
  const id = choferId ? Number(choferId) : null;
  this.vehiculosSeleccionados[index].choferId = id;
  this.servicioState.setVehiculosSeleccionados(this.vehiculosSeleccionados);
}

onAlmacenChange(index: number, almacenId: string): void {
  // Convertir a número y actualizar
  const id = almacenId ? Number(almacenId) : null;
  this.vehiculosSeleccionados[index].almacenId = id;
  this.servicioState.setVehiculosSeleccionados(this.vehiculosSeleccionados);
}
}

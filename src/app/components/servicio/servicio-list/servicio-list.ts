import { Component, OnInit } from '@angular/core';
import { Servicio } from '../../../models/servicio';
import { ServicioService } from '../../../services/servicio';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-servicio-list',
  imports: [Sidebar, CommonModule, ReactiveFormsModule],
  templateUrl: './servicio-list.html',
  styleUrl: './servicio-list.css',
})
export class ServicioList implements OnInit{
  servicios: Servicio[] = [];
  loading = false;
  searchForm: FormGroup;

  constructor(
    private servicioService: ServicioService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      codigo: ['']
    });
  }

  ngOnInit(): void {
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.loading = true;
    this.servicioService.getAllServicios().subscribe({
      next: (data) => {
        this.servicios = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar servicios:', error);
        this.loading = false;
      }
    });
  }

  buscarPorCodigo(): void {
    const codigo = this.searchForm.get('codigo')?.value;
    if (codigo.trim()) {
      this.loading = true;
      this.servicioService.buscarServiciosByCodigo(codigo).subscribe({
        next: (data) => {
          this.servicios = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al buscar servicios:', error);
          this.loading = false;
        }
      });
    } else {
      this.cargarServicios();
    }
  }

  nuevoServicio(): void {
    this.router.navigate(['/servicios/empresa']);
  }

  editarServicio(servicio: Servicio): void {
    this.router.navigate(['/servicios/editar', servicio.id]);
  }

  eliminarServicio(servicio: Servicio): void {
  if (!servicio.id) {
    alert('Error: ID del servicio no válido');
    return;
  }

  if (confirm(`¿Está seguro de eliminar el servicio ${servicio.codigo}?`)) {
    this.servicioService.eliminarServicio(servicio.id).subscribe({
      next: () => {
        this.cargarServicios();
        alert('Servicio eliminado correctamente');
      },
      error: (error) => {
        console.error('Error al eliminar servicio:', error);
        alert('Error al eliminar servicio: ' + (error.error?.error || error.message));
      }
    });
  }
  }
  verDetalles(servicio: Servicio): void {
    this.router.navigate(['/servicios', servicio.id]);
  }
}

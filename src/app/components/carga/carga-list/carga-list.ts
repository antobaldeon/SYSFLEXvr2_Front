import { Component, OnInit } from '@angular/core';
import { ServicioService } from '../../../services/servicio';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-carga-list',
  imports: [Sidebar, CommonModule],
  templateUrl: './carga-list.html',
  styleUrl: './carga-list.css',
})
export class CargaList implements OnInit {
  servicios: any[] = [];
  loading = false;

  constructor(
    private servicioService: ServicioService,
    private router: Router
  ) {}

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

  verDetalles(servicio: any): void {
    this.router.navigate(['/carga/detalles', servicio.id]);
  }

  volver(): void {
    this.router.navigate(['/servicios']);
  }

}

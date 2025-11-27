import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServicioService } from '../../../services/servicio';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-carga-detalles',
  imports: [CommonModule, Sidebar],
  templateUrl: './carga-detalles.html',
  styleUrl: './carga-detalles.css',
})
export class CargaDetalles implements OnInit{
  servicio: any = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private servicioService: ServicioService
  ) {}

  ngOnInit(): void {
    const servicioId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarServicio(servicioId);
  }

  cargarServicio(id: number): void {
    this.loading = true;
    this.servicioService.getServicioById(id).subscribe({
      next: (data) => {
        this.servicio = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar servicio:', error);
        this.loading = false;
        alert('Error al cargar servicio');
      }
    });
  }

  registrarCarga(servicioVehiculo: any): void {
    this.router.navigate(['/carga/form', servicioVehiculo.id]);
  }

  volver(): void {
    this.router.navigate(['/carga']);
  }

}

import { Component, OnInit } from '@angular/core';
import { Empresa } from '../../../models/empresa';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmpresaService } from '../../../services/empresa';
import { Router } from '@angular/router';
import { ServicioEstado } from '../../../services/servicio-estado';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../sidebar/sidebar';

@Component({
  selector: 'app-servicio-empresa',
  imports: [Sidebar, CommonModule, ReactiveFormsModule],
  templateUrl: './servicio-empresa.html',
  styleUrl: './servicio-empresa.css',
})
export class ServicioEmpresa implements OnInit{
  empresas: Empresa[] = [];
  loading = false;
  empresaForm: FormGroup;

  constructor(
    private empresaService: EmpresaService,
    private servicioEstado: ServicioEstado,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.empresaForm = this.fb.group({
      empresaId: ['', Validators.required],
      fecha: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarEmpresas();
  }

  cargarEmpresas(): void {
    this.loading = true;
    this.empresaService.getAllEmpresas().subscribe({
      next: (data) => {
        this.empresas = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar empresas:', error);
        this.loading = false;
        alert('Error al cargar empresas');
      }
    });
  }

  continuar(): void {
    if (this.empresaForm.valid) {
      const formData = this.empresaForm.value;
      
      // Guardar en el estado del servicio
      this.servicioEstado.setEmpresaSeleccionada({
        empresaId: formData.empresaId,
        fecha: formData.fecha
      });

      // Navegar a la siguiente vista
      this.router.navigate(['/servicios/vehiculos']);
    } else {
      alert('Por favor seleccione una empresa y fecha');
    }
  }

  cancelar(): void {
    this.router.navigate(['/servicios']);
  }
}

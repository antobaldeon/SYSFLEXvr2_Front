import { Routes } from '@angular/router';
import { ServicioList } from './components/servicio/servicio-list/servicio-list';
import { ServicioEmpresa } from './components/servicio/servicio-empresa/servicio-empresa';
import { ServicioVehiculos } from './components/servicio/servicio-vehiculos/servicio-vehiculos';
import { ServicioEdit } from './components/servicio/servicio-edit/servicio-edit';
import { HomeSecretaria } from './components/home-secretaria/home';
import { CargaList } from './components/carga/carga-list/carga-list';
import { CargaDetalles } from './components/carga/carga-detalles/carga-detalles';
import { CargaForm } from './components/carga/carga-form/carga-form';
import { Login } from './components/login/login';
import { AuthGuard } from './guards/auth-guard';
import { MantenimientoComponent } from './components/Mantenimiento/mantenimiento/mantenimiento';
import { VehiculoComponent } from './components/Mantenimiento/vehiculo/vehiculo';
import { HomeGerente } from './components/home-gerente/home';
import { RoleGuard } from './guards/role-guard';
import { HomeChofer } from './components/home-chofer/home';

export const routes: Routes = [
  // LOGIN SIEMPRE PRIMERO
  { path: 'login', component: Login },

  // RUTA INICIAL → login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

    // HOME según rol
  { 
    path: 'home-gerente', 
    component: HomeGerente,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_Gerente Operaciones'] }
  },

  { 
    path: 'home-secretaria', 
    component: HomeSecretaria,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_Secretaria'] }
  },

  { 
    path: 'home-chofer', 
    component: HomeChofer,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_Chofer'] }
  },
  // CASO DE USO 1 - SERVICIO
  { path: 'servicio', component: ServicioList, canActivate: [AuthGuard] },
  { path: 'servicios/empresa', component: ServicioEmpresa, canActivate: [AuthGuard] },
  { path: 'servicios/vehiculos', component: ServicioVehiculos, canActivate: [AuthGuard] },

  // CASO DE USO 2 - CARGA
  { path: 'carga', component: CargaList, canActivate: [AuthGuard] },
  { path: 'carga/detalles/:id', component: CargaDetalles, canActivate: [AuthGuard] },
  { path: 'carga/form/:id', component: CargaForm, canActivate: [AuthGuard] },

  // CASO DE USO 9-10 - Mantenimiento
  { path: 'mantenimiento', component: MantenimientoComponent, canActivate: [AuthGuard] },
  { path: 'vehiculo', component: VehiculoComponent, canActivate: [AuthGuard] },

  // Cualquier ruta inexistente → login
  { path: '**', redirectTo: 'login' }
];

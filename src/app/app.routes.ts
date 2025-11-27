import { Routes } from '@angular/router';
import { ServicioList } from './components/servicio/servicio-list/servicio-list';
import { ServicioEmpresa } from './components/servicio/servicio-empresa/servicio-empresa';
import { ServicioVehiculos } from './components/servicio/servicio-vehiculos/servicio-vehiculos';
import { ServicioEdit } from './components/servicio/servicio-edit/servicio-edit';
import { Home } from './components/home/home';
import { CargaList } from './components/carga/carga-list/carga-list';
import { CargaDetalles } from './components/carga/carga-detalles/carga-detalles';
import { CargaForm } from './components/carga/carga-form/carga-form';
import { Login } from './components/login/login';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  
  // HOME - Protegido con autenticación
  { path: '', component: Home, canActivate: [AuthGuard] },
  { path: 'home', component: Home, canActivate: [AuthGuard] },

  // CASO DE USO 1 - REGISTRAR SERVICIO (Módulo SERVICIO)
  { path: 'servicio', component: ServicioList },
  { path: 'servicio/empresa', component: ServicioEmpresa },
  { path: 'servicio/vehiculos', component: ServicioVehiculos },

  // CASO DE USO 2 - REGISTRAR CARGA (Módulo SERVICIO)
  { path: 'carga', component: CargaList },
  { path: 'carga/detalles/:id', component: CargaDetalles },
  { path: 'carga/form/:id', component: CargaForm },

  // Redirección por defecto
  { path: '**', redirectTo: '/home', pathMatch: 'full' }
];

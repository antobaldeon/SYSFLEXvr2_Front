import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { Auth } from '../services/auth';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {

  constructor(private auth: Auth, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    const requiredRoles: string[] = route.data['roles'] || [];
    const token = this.auth.getToken();
    const userRole = this.auth.getRoleFromToken(); // puede ser null

    console.log("🎭 ROLE GUARD → rol usuario:", userRole);
    console.log("🔐 Roles permitidos para esta ruta:", requiredRoles);

    // Si no hay token → login
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    // Si no existe rol en el token → no autorizado
    if (!userRole) {
      this.router.navigate(['/login']);
      return false;
    }

    // Si la ruta no requiere roles, permitir
    if (requiredRoles.length === 0) return true;

    // Validación exacta del rol
    if (requiredRoles.includes(userRole as string)) {
      return true;
    }

    console.warn("⛔ Rol NO autorizado. Redirigiendo…");
    this.router.navigate(['/login']);
    return false;
  }
}

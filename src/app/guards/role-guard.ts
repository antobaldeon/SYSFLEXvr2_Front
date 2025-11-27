import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { Auth } from '../services/auth';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate{
  constructor(private authService: Auth, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const requiredOperations = route.data['requiredOperations'] || [];
    
    if (this.authService.hasAnyOperation(requiredOperations)) {
      return true;
    }
    
    this.router.navigate(['/home']);
    return false;
  }
  
}

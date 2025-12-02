import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  constructor(private authService: Auth) {}

  getUsername(): string {
    return this.authService.getUsername();
  }
  getHomeLink(): string {
  const role = this.authService.getUserRole();

  switch (role) {
    case 'ROLE_Secretaria':
      return '/home-secretaria';
    case 'ROLE_Gerente Operaciones':
      return '/home-gerente';
    case 'ROLE_Chofer':
      return '/home-chofer';
    default:
      return '/login';
  }
}


  getUserRole(): string {
    return this.authService.getUserRole();
  }

  logout() {
    this.authService.logout();
  }
}

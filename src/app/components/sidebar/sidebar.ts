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

  getUserRole(): string {
    return this.authService.getUserRole();
  }

  logout() {
    this.authService.logout();
  }
}

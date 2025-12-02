import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-home',
  imports: [Sidebar, CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeSecretaria {
  
  constructor(private auth: Auth) {}

  getUsername() { return this.auth.getUsername(); }
  getUserRole() { return this.auth.getUserRole(); }

}

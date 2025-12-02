import { Component, OnInit } from '@angular/core';
import { LoginRequest } from '../../models/login-request';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{
  loginForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {}

  onSubmit() {
  if (this.loginForm.invalid) return;

    this.loading = true;
    this.error = '';

    const credentials = this.loginForm.value;

    console.log("🔐 Login request enviado...");

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.loading = false;

        console.log("🔐 Token recibido:", response.token);

        if (!response.token) {
          this.error = "El servidor no devolvió un token";
          return;
        }

        this.authService.saveToken(response.token);

        const rol = this.authService.getRoleFromToken();
        console.log("🎭 ROL DECODIFICADO:", rol);

        if (!rol) {
          this.error = "Rol no autorizado";
          return;
        }

        // Navegación por rol
        switch (rol) {
          case "ROLE_Secretaria":
            this.router.navigate(['/home-secretaria']);
            break;
          case "ROLE_Gerente Operaciones":
            this.router.navigate(['/home-gerente']);
            break;
          case "ROLE_Chofer":
            this.router.navigate(['/home-chofer']);
            break;
          default:
            this.error = "Rol no autorizado";
        }
        },

      error: () => {
        this.loading = false;
        this.error = 'Usuario o contraseña incorrectos';
      }
  });
}


  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }
}

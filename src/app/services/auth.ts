import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../models/login-request';
import { UserInfo } from '../models/user-info';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'http://localhost:9090/auth';
  private currentUserSubject = new BehaviorSubject<UserInfo | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.loadUserFromStorage();
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          if (response.token) {
            localStorage.setItem('token', response.token);
            this.decodeAndStoreUserInfo(response.token);
          }
        })
      );
  }
  getRoleFromToken(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    const payload = JSON.parse(atob(token.split('.')[1]));

    return payload.rol || null;   // ← AQUÍ EL CAMBIO IMPORTANTE
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }


  private decodeAndStoreUserInfo(token: string) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userInfo: UserInfo = {
        username: payload.username,
        rol: payload.rol,
        operations: payload.operations || []
      };
      this.currentUserSubject.next(userInfo);
      localStorage.setItem('userInfo', JSON.stringify(userInfo));
    } catch (error) {
      console.error('Error decoding token:', error);
    }
  }

  private loadUserFromStorage() {
    const userInfo = localStorage.getItem('userInfo');
    const token = localStorage.getItem('token');

    if (userInfo && token) {
      this.currentUserSubject.next(JSON.parse(userInfo));
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  hasOperation(operation: string): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.operations.includes(operation) : false;
  }

  hasAnyOperation(operations: string[]): boolean {
    const user = this.currentUserSubject.value;
    return user ? operations.some(op => user.operations.includes(op)) : false;
  }

  getUserRole(): string {
    return this.currentUserSubject.value?.rol || '';
  }

  getUsername(): string {
    return this.currentUserSubject.value?.username || '';
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }


  private decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  }

  getUserPermissions(): string[] {
    const permissions = localStorage.getItem('userPermissions');
    return permissions ? JSON.parse(permissions) : [];
  }

  hasPermission(permission: string): boolean {
    const permissions = this.getUserPermissions();
    return permissions.includes(permission) || permissions.includes('ADMIN');
  }

}

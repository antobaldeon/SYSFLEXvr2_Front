import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auth } from '../services/auth';


export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // Excluir el endpoint de login para no agregar token
  if (req.url.includes('/auth/login')) {
    console.log('🔐 Login request - sin token');
    return next(req);
  }

  const token = localStorage.getItem('token');
  
  console.log('🔐 JWT Interceptor ejecutado');
  console.log('URL:', req.url);
  console.log('Método:', req.method);
  console.log('Token en localStorage:', !!token);
  
  if (token) {
    console.log('Token:', token.substring(0, 20) + '...');
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    console.log('Header Authorization agregado');
    return next(cloned);
  }
  
  console.log('❌ No hay token, request sin autorización');
  return next(req);
};
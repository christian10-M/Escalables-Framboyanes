import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private api: ApiService, private router: Router) {}

  login(email: string, password: string) {
    return this.api.login({ email, password });
  }

  guardarSesion(token: string, rol: string, nombre: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('rol', rol);
    localStorage.setItem('nombre', nombre);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('rol');
    localStorage.removeItem('nombre');
    this.router.navigate(['/']);
  }

  estaLogueado(): boolean {
    return !!localStorage.getItem('token');
  }

  esAdmin(): boolean {
    return localStorage.getItem('rol') === 'admin';
  }

  getNombre(): string {
    return localStorage.getItem('nombre') ?? '';
  }
}
import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiService } from './api.service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(
    private api: ApiService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(email: string, password: string) {
    return this.api.login({ email, password });
  }

  guardarSesion(token: string, rol: string, nombre: string) {
    if (!this.isBrowser) return;
    localStorage.setItem('token', token);
    localStorage.setItem('rol', rol);
    localStorage.setItem('nombre', nombre);
  }

  logout() {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      localStorage.removeItem('rol');
      localStorage.removeItem('nombre');
    }
    this.router.navigate(['/']);
  }

  estaLogueado(): boolean {
    if (!this.isBrowser) return false;
    return !!localStorage.getItem('token');
  }

  esAdmin(): boolean {
    if (!this.isBrowser) return false;
    return localStorage.getItem('rol') === 'admin';
  }

  getNombre(): string {
    if (!this.isBrowser) return '';
    return localStorage.getItem('nombre') ?? '';
  }
}
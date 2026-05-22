import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PartidosService {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private base = 'http://localhost:3000/api';

  partidos      = signal<any[]>([]);
  partidoActual = signal<any>(null);
  cargando      = signal(false);

  private getToken() {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem('token');
  }

  private headers() {
    const token = this.getToken();
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  cargarTodos() {
    this.cargando.set(true);
    this.http.get<any[]>(`${this.base}/partidos`).subscribe({
      next: (data) => { this.partidos.set(data); this.cargando.set(false); },
      error: () => this.cargando.set(false)
    });
  }

  cargarUno(id: string) {
    this.cargando.set(true);
    this.partidoActual.set(null);
    this.http.get<any>(`${this.base}/partidos/${id}`).subscribe({
      next: (data) => { this.partidoActual.set(data); this.cargando.set(false); },
      error: () => this.cargando.set(false)
    });
  }

  crear(data: any) {
    return this.http.post(`${this.base}/partidos`, data, this.headers());
  }

  actualizar(id: string, data: any) {
    return this.http.put(`${this.base}/partidos/${id}`, data, this.headers());
  }

  eliminar(id: string) {
    return this.http.delete(`${this.base}/partidos/${id}`, this.headers());
  }
}
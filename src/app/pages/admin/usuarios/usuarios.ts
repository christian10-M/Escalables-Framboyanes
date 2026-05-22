import { Component, OnInit, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios implements OnInit {

  private http       = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private base       = 'http://localhost:3000/api';

  usuarios  = signal<any[]>([]);
  cargando  = signal(false);

  roles = ['usuario', 'admin'];

  private headers() {
    if (!isPlatformBrowser(this.platformId)) return {};
    const token = localStorage.getItem('token');
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  ngOnInit() { this.cargar(); }

  cargar() {
    this.cargando.set(true);
    this.http.get<any[]>(`${this.base}/usuarios`, this.headers()).subscribe({
      next: (data) => { this.usuarios.set(data); this.cargando.set(false); },
      error: () => this.cargando.set(false)
    });
  }

  cambiarRol(id: string, rol: string) {
    this.http.put(`${this.base}/usuarios/${id}/rol`, { rol }, this.headers())
      .subscribe(() => this.cargar());
  }

  eliminar(id: string) {
    if (!confirm('¿Eliminar este usuario?')) return;
    this.http.delete(`${this.base}/usuarios/${id}`, this.headers())
      .subscribe(() => this.cargar());
  }
}
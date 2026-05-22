import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HomeService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/api';

  jugadores    = signal<any[]>([]);
  noticias     = signal<any[]>([]);
  competencias = signal<any[]>([]);
  partidos     = signal<any[]>([]);
  cargando     = signal(false);

  // Cuántos caben en una fila (se calcula según el ancho de pantalla)
  itemsPorFila(): number {
    const ancho = typeof window !== 'undefined' ? window.innerWidth : 1200;
    if (ancho >= 1200) return 4;
    if (ancho >= 900)  return 3;
    if (ancho >= 600)  return 2;
    return 1;
  }

  cargarTodo() {
    this.cargando.set(true);
    forkJoin({
      jugadores:    this.http.get<any[]>(`${this.base}/jugadores`),
      noticias:     this.http.get<any[]>(`${this.base}/noticias`),
      competencias: this.http.get<any[]>(`${this.base}/competencias`),
      partidos:     this.http.get<any[]>(`${this.base}/partidos`)
    }).subscribe({
      next: (data) => {
        const n = this.itemsPorFila();
        this.jugadores.set(data.jugadores.slice(0, n));
        this.noticias.set(data.noticias.slice(0, n));
        this.competencias.set(data.competencias.slice(0, n));
        this.partidos.set(data.partidos.slice(0, n));

        // Guardar totales para saber si mostrar "ver más"
        this._totalJugadores    = data.jugadores.length;
        this._totalNoticias     = data.noticias.length;
        this._totalCompetencias = data.competencias.length;
        this._totalPartidos     = data.partidos.length;

        this.cargando.set(false);
      },
      error: () => this.cargando.set(false)
    });
  }

  _totalJugadores    = 0;
  _totalNoticias     = 0;
  _totalCompetencias = 0;
  _totalPartidos     = 0;

  hayMasJugadores()    { return this._totalJugadores    > this.itemsPorFila(); }
  hayMasNoticias()     { return this._totalNoticias     > this.itemsPorFila(); }
  hayMasCompetencias() { return this._totalCompetencias > this.itemsPorFila(); }
  hayMasPartidos()     { return this._totalPartidos     > this.itemsPorFila(); }
}
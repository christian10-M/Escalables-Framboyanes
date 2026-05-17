import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private base = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // ── Helpers ──────────────────────────────────────────
  private headers() {
    const token = localStorage.getItem('token');
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  // ── Auth ─────────────────────────────────────────────
  login(data: any): Observable<any> {
    return this.http.post(`${this.base}/auth/login`, data);
  }
  registro(data: any): Observable<any> {
    return this.http.post(`${this.base}/auth/registro`, data);
  }

  // ── Jugadores ─────────────────────────────────────────
  getJugadores(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/jugadores`);
  }
  getJugador(id: string): Observable<any> {
    return this.http.get(`${this.base}/jugadores/${id}`);
  }
  crearJugador(data: any): Observable<any> {
    return this.http.post(`${this.base}/jugadores`, data, this.headers());
  }
  actualizarJugador(id: string, data: any): Observable<any> {
    return this.http.put(`${this.base}/jugadores/${id}`, data, this.headers());
  }
  eliminarJugador(id: string): Observable<any> {
    return this.http.delete(`${this.base}/jugadores/${id}`, this.headers());
  }

  // ── Competencias ──────────────────────────────────────
  getCompetencias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/competencias`);
  }
  getCompetencia(id: string): Observable<any> {
    return this.http.get(`${this.base}/competencias/${id}`);
  }
  crearCompetencia(data: any): Observable<any> {
    return this.http.post(`${this.base}/competencias`, data, this.headers());
  }
  actualizarCompetencia(id: string, data: any): Observable<any> {
    return this.http.put(`${this.base}/competencias/${id}`, data, this.headers());
  }
  eliminarCompetencia(id: string): Observable<any> {
    return this.http.delete(`${this.base}/competencias/${id}`, this.headers());
  }

  // ── Partidos ──────────────────────────────────────────
  getPartidos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/partidos`);
  }
  getPartido(id: string): Observable<any> {
    return this.http.get(`${this.base}/partidos/${id}`);
  }
  crearPartido(data: any): Observable<any> {
    return this.http.post(`${this.base}/partidos`, data, this.headers());
  }
  actualizarPartido(id: string, data: any): Observable<any> {
    return this.http.put(`${this.base}/partidos/${id}`, data, this.headers());
  }
  eliminarPartido(id: string): Observable<any> {
    return this.http.delete(`${this.base}/partidos/${id}`, this.headers());
  }

  // ── Noticias ──────────────────────────────────────────
  getNoticias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/noticias`);
  }
  getNoticia(id: string): Observable<any> {
    return this.http.get(`${this.base}/noticias/${id}`);
  }
  crearNoticia(data: any): Observable<any> {
    return this.http.post(`${this.base}/noticias`, data, this.headers());
  }
  actualizarNoticia(id: string, data: any): Observable<any> {
    return this.http.put(`${this.base}/noticias/${id}`, data, this.headers());
  }
  eliminarNoticia(id: string): Observable<any> {
    return this.http.delete(`${this.base}/noticias/${id}`, this.headers());
  }
}
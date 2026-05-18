import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [CommonModule, RouterLink, CardCirculo, SeccionHeader, BarraBusqueda],
  templateUrl: './jugadores.html',
  styleUrl: './jugadores.css'
})
export class Jugadores implements OnInit {

  todos: any[] = [];
  filtrados: any[] = [];

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getJugadores().subscribe({
      next: (data) => {
        this.todos = data;
        this.filtrados = data;
      },
      error: (e) => console.error(e)
    });
  }

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtrados = this.todos.filter(j =>
      j.nombre.toLowerCase().includes(t)
    );
  }
}
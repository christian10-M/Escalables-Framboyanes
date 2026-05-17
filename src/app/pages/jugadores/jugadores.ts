import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';

@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [CardCirculo, SeccionHeader, BarraBusqueda],
  templateUrl: './jugadores.html',
  styleUrl: './jugadores.css'
})
export class Jugadores implements OnInit {

  todos: any[] = [];
  filtrados: any[] = [];

  constructor(private api: ApiService) {}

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
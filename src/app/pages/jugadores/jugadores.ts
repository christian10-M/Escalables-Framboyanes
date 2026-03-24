import { Component } from '@angular/core';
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
export class Jugadores {

  todos = [
    { id: 1, nombre: 'Jugador 1', imagen: '' },
    { id: 2, nombre: 'Jugador 2', imagen: '' },
    { id: 3, nombre: 'Jugador 3', imagen: '' },
    { id: 4, nombre: 'Jugador 4', imagen: '' },
    { id: 5, nombre: 'Jugador 5', imagen: '' },
    { id: 6, nombre: 'Jugador 6', imagen: '' },
  ];

  filtrados = [...this.todos];

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtrados = this.todos.filter(j =>
      j.nombre.toLowerCase().includes(t)
    );
  }
}
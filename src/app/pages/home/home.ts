import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardRect } from '../../components/card-rect/card-rect';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CardRect, CardCirculo, SeccionHeader],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  jugadores = [
    { id: 1, nombre: 'Jugador 1', imagen: '' },
    { id: 2, nombre: 'Jugador 2', imagen: '' },
    { id: 3, nombre: 'Jugador 3', imagen: '' },
  ];

  noticias = [
    { id: 1, titulo: 'Noticia destacada 1', imagen: '' },
    { id: 2, titulo: 'Noticia destacada 2', imagen: '' },
    { id: 3, titulo: 'Noticia destacada 3', imagen: '' },
  ];

  competencias = [
    { id: 1, nombre: 'Liga Municipal', imagen: '' },
    { id: 2, nombre: 'Copa Regional', imagen: '' },
    { id: 3, nombre: 'Torneo Apertura', imagen: '' },
  ];
}
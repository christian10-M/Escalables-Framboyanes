import { Component } from '@angular/core';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';

@Component({
  selector: 'app-competencias',
  standalone: true,
  imports: [CardCirculo, SeccionHeader],
  templateUrl: './competencias.html',
  styleUrl: './competencias.css'
})
export class Competencias {

  activas = [
    { id: 1, nombre: 'Liga Municipal', imagen: '' },
    { id: 2, nombre: 'Copa Regional', imagen: '' },
    { id: 3, nombre: 'Torneo Apertura', imagen: '' },
  ];

  pasadas = [
    { id: 4, nombre: 'Liga 2023', imagen: '' },
    { id: 5, nombre: 'Copa Clausura 2023', imagen: '' },
  ];
}
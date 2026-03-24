import { Component } from '@angular/core';
import { CardRect } from '../../components/card-rect/card-rect';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';

@Component({
  selector: 'app-multimedia',
  standalone: true,
  imports: [CardRect, SeccionHeader, BarraBusqueda],
  templateUrl: './multimedia.html',
  styleUrl: './multimedia.css'
})
export class Multimedia {

  fotos = [
    { id: 1, titulo: 'Galería partido vs Tigres', imagen: '' },
    { id: 2, titulo: 'Entrenamiento semana 12', imagen: '' },
    { id: 3, titulo: 'Celebración campeonato', imagen: '' },
  ];

  videos = [
    { id: 4, titulo: 'Resumen Framboyanes 2-1 Rayos', imagen: '' },
    { id: 5, titulo: 'Mejores goles de la temporada', imagen: '' },
    { id: 6, titulo: 'Highlights torneo regional', imagen: '' },
  ];
}
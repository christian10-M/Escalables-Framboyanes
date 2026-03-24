import { Component } from '@angular/core';
import { CardRect } from '../../components/card-rect/card-rect';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';

@Component({
  selector: 'app-noticias',
  standalone: true,
  imports: [CardRect, SeccionHeader, BarraBusqueda],
  templateUrl: './noticias.html',
  styleUrl: './noticias.css'
})
export class Noticias {

  todas = [
    { id: 1, titulo: 'Gran victoria ante los Tigres', imagen: '' },
    { id: 2, titulo: 'Nuevo fichaje para la temporada', imagen: '' },
    { id: 3, titulo: 'Convocatoria para el torneo regional', imagen: '' },
    { id: 4, titulo: 'Entrenamiento especial esta semana', imagen: '' },
  ];

  filtradas = [...this.todas];

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtradas = this.todas.filter(n =>
      n.titulo.toLowerCase().includes(t)
    );
  }
}
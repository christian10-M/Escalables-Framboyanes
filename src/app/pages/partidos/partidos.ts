import { Component } from '@angular/core';
import { CardRect } from '../../components/card-rect/card-rect';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';

@Component({
  selector: 'app-partidos',
  standalone: true,
  imports: [CardRect, SeccionHeader, BarraBusqueda],
  templateUrl: './partidos.html',
  styleUrl: './partidos.css'
})
export class Partidos {

  proximos = [
    { id: 1, titulo: 'Framboyanes vs Tigres', detalle: '28 Mar - 18:00', imagen: '' },
    { id: 2, titulo: 'Framboyanes vs Leones', detalle: '05 Abr - 16:00', imagen: '' },
    { id: 3, titulo: 'Framboyanes vs Águilas', detalle: '12 Abr - 19:00', imagen: '' },
  ];

  ultimos = [
    { id: 4, titulo: 'Framboyanes 2 - 1 Rayos', detalle: 'Victoria', imagen: '' },
    { id: 5, titulo: 'Venados 0 - 0 Framboyanes', detalle: 'Empate', imagen: '' },
    { id: 6, titulo: 'Framboyanes 3 - 2 Cóndores', detalle: 'Victoria', imagen: '' },
  ];

  proximosFiltrados = [...this.proximos];
  ultimosFiltrados = [...this.ultimos];

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.proximosFiltrados = this.proximos.filter(p =>
      p.titulo.toLowerCase().includes(t)
    );
    this.ultimosFiltrados = this.ultimos.filter(p =>
      p.titulo.toLowerCase().includes(t)
    );
  }
}
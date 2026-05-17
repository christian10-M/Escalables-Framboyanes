import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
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
export class Noticias implements OnInit {

  todas: any[] = [];
  filtradas: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getNoticias().subscribe({
      next: (data) => {
        this.todas = data;
        this.filtradas = data;
      },
      error: (e) => console.error(e)
    });
  }

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtradas = this.todas.filter(n =>
      n.titulo.toLowerCase().includes(t)
    );
  }
}
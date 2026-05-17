import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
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
export class Partidos implements OnInit {

  proximos: any[] = [];
  ultimos: any[] = [];
  proximosFiltrados: any[] = [];
  ultimosFiltrados: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getPartidos().subscribe({
      next: (data) => {
        this.proximos = data.filter((p: any) => !p.jugado);
        this.ultimos  = data.filter((p: any) =>  p.jugado);
        this.proximosFiltrados = [...this.proximos];
        this.ultimosFiltrados  = [...this.ultimos];
      },
      error: (e) => console.error(e)
    });
  }

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.proximosFiltrados = this.proximos.filter(p =>
      p.rival.toLowerCase().includes(t)
    );
    this.ultimosFiltrados = this.ultimos.filter(p =>
      p.rival.toLowerCase().includes(t)
    );
  }
}
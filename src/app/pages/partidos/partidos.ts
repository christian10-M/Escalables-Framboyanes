import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PartidosService } from '../../services/partidos.service';
import { AuthService } from '../../services/auth.service';
import { CardRect } from '../../components/card-rect/card-rect';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';
import { BtnNuevo } from '../../components/btn-nuevo/btn-nuevo';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-partidos',
  standalone: true,
  imports: [RouterLink, CardRect, SeccionHeader, BarraBusqueda, BtnNuevo, DatePipe],
  templateUrl: './partidos.html',
  styleUrl: './partidos.css'
})
export class Partidos implements OnInit {

  proximos: any[] = [];
  ultimos:  any[] = [];
  proximosFiltrados: any[] = [];
  ultimosFiltrados:  any[] = [];

  constructor(
    public partidosService: PartidosService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.partidosService.cargarTodos();
    this.actualizarListas();
  }

  actualizarListas() {
    const todos = this.partidosService.partidos();
    this.proximos = todos.filter(p => !p.jugado);
    this.ultimos  = todos.filter(p =>  p.jugado);
    this.proximosFiltrados = [...this.proximos];
    this.ultimosFiltrados  = [...this.ultimos];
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
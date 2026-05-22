import { Component, OnInit } from '@angular/core';
import { JugadoresService } from '../../services/jugadores.service';
import { AuthService } from '../../services/auth.service';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { BtnNuevo } from '../../components/btn-nuevo/btn-nuevo';


@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [SeccionHeader, BarraBusqueda, CardCirculo, BtnNuevo],
  templateUrl: './jugadores.html',
  styleUrl: './jugadores.css'
})
export class Jugadores implements OnInit {

  filtrados: any[] = [];

  constructor(
    public jugadoresService: JugadoresService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.jugadoresService.cargarTodos();
    // Cuando la signal cambie, actualizar filtrados
    this.filtrados = this.jugadoresService.jugadores();
  }

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtrados = this.jugadoresService.jugadores().filter(j =>
      j.nombre.toLowerCase().includes(t)
    );
  }
}
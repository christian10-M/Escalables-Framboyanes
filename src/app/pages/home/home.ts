import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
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
export class Home implements OnInit {

  jugadores:    any[] = [];
  noticias:     any[] = [];
  competencias: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getJugadores().subscribe(data    => this.jugadores    = data.slice(0, 3));
    this.api.getNoticias().subscribe(data     => this.noticias     = data.slice(0, 3));
    this.api.getCompetencias().subscribe(data => this.competencias = data.slice(0, 3));
  }
}
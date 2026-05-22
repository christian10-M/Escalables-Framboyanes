import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeService } from '../../services/home.service';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { CardRect } from '../../components/card-rect/card-rect';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, SeccionHeader, CardCirculo, CardRect],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  constructor(public homeService: HomeService) {}

  ngOnInit() {
    this.homeService.cargarTodo();
  }
}
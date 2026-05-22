import { Component, OnInit } from '@angular/core';
import { CompetenciasService } from '../../services/competencias.service';
import { AuthService } from '../../services/auth.service';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BtnNuevo } from '../../components/btn-nuevo/btn-nuevo';

@Component({
  selector: 'app-competencias',
  standalone: true,
  imports: [CardCirculo, SeccionHeader, BtnNuevo],
  templateUrl: './competencias.html',
  styleUrl: './competencias.css'
})
export class Competencias implements OnInit {

  constructor(
    public competenciasService: CompetenciasService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.competenciasService.cargarTodos();
  }
}
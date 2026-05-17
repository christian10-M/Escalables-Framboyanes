import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CardCirculo } from '../../components/card-circulo/card-circulo';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';

@Component({
  selector: 'app-competencias',
  standalone: true,
  imports: [CardCirculo, SeccionHeader],
  templateUrl: './competencias.html',
  styleUrl: './competencias.css'
})
export class Competencias implements OnInit {

  activas: any[] = [];
  pasadas: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCompetencias().subscribe({
      next: (data) => {
        this.activas = data.filter((c: any) => c.activa);
        this.pasadas = data.filter((c: any) => !c.activa);
      },
      error: (e) => console.error(e)
    });
  }
}
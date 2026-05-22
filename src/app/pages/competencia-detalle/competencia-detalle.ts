import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CompetenciasService } from '../../services/competencias.service';
import { AdminAcciones } from '../../components/admin-acciones/admin-acciones';

@Component({
  selector: 'app-competencia-detalle',
  standalone: true,
  imports: [AdminAcciones, RouterLink, DatePipe],
  templateUrl: './competencia-detalle.html',
  styleUrl: './competencia-detalle.css'
})
export class CompetenciaDetalle implements OnInit {

  partidos: any[] = [];

  constructor(
    private route: ActivatedRoute,
    public competenciasService: CompetenciasService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.competenciasService.cargarUno(id);
  }

  eliminar() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.competenciasService.eliminar(id).subscribe(() => {
      this.router.navigate(['/competencias']);
    });
  }
}
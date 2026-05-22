import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PartidosService } from '../../services/partidos.service';
import { AdminAcciones } from '../../components/admin-acciones/admin-acciones';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-partido-detalle',
  standalone: true,
  imports: [AdminAcciones, RouterLink, DatePipe, UpperCasePipe],
  templateUrl: './partido-detalle.html',
  styleUrl: './partido-detalle.css'
})
export class PartidoDetalle implements OnInit {

  constructor(
    private route: ActivatedRoute,
    public partidosService: PartidosService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.partidosService.cargarUno(id);
  }

  eliminar() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.partidosService.eliminar(id).subscribe(() => {
      this.router.navigate(['/partidos']);
    });
  }
}
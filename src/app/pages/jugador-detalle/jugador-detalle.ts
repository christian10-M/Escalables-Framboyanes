import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AdminAcciones } from '../../components/admin-acciones/admin-acciones';

@Component({
  selector: 'app-jugador-detalle',
  standalone: true,
  imports: [AdminAcciones, DatePipe],
  templateUrl: './jugador-detalle.html',
  styleUrl: './jugador-detalle.css'
})
export class JugadorDetalle implements OnInit {

  jugador: any = null;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.getJugador(id).subscribe({
      next: (data) => { this.jugador = data; this.cargando = false; },
      error: ()     => { this.cargando = false; }
    });
  }

  eliminar() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.eliminarJugador(id).subscribe(() => {
      this.router.navigate(['/jugadores']);
    });
  }
}
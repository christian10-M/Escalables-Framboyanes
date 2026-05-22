import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { JugadoresService } from '../../services/jugadores.service';
import { AdminAcciones } from '../../components/admin-acciones/admin-acciones';
import { BotonVolver } from '../../components/boton-volver/boton-volver';

@Component({
  selector: 'app-jugador-detalle',
  standalone: true,
  imports: [AdminAcciones, DatePipe, RouterLink, BotonVolver],
  templateUrl: './jugador-detalle.html',
  styleUrl: './jugador-detalle.css'
})
export class JugadorDetalle implements OnInit {

  constructor(
    private route: ActivatedRoute,
    public jugadoresService: JugadoresService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.jugadoresService.cargarUno(id);
  }

  eliminar() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.jugadoresService.eliminar(id).subscribe(() => {
      this.router.navigate(['/jugadores']);
    });
  }
}
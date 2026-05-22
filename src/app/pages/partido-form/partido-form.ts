import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PartidosService } from '../../services/partidos.service';
import { CompetenciasService } from '../../services/competencias.service';

@Component({
  selector: 'app-partido-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './partido-form.html',
  styleUrl: './partido-form.css'
})
export class PartidoForm implements OnInit {

  esEdicion = false;
  id = '';
  guardando = false;
  error = '';

  partido: any = {
    rival: '', fecha: '', lugar: '', esLocal: true,
    competencia: '', jugado: false, destacado: false,
    golesLocal: null, golesVisitante: null, imagen: ''
  };

  constructor(
    private route: ActivatedRoute,
    private partidosService: PartidosService,
    public competenciasService: CompetenciasService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.esEdicion = !!this.id && this.id !== 'nuevo';

    this.competenciasService.cargarTodos();

    if (this.esEdicion) {
      this.partidosService.cargarUno(this.id);
      const interval = setInterval(() => {
        const p = this.partidosService.partidoActual();
        if (p) {
          this.partido = {
            ...p,
            competencia: p.competencia?._id || p.competencia,
            fecha: p.fecha
              ? new Date(p.fecha).toISOString().slice(0, 16)
              : ''
          };
          clearInterval(interval);
        }
      }, 100);
    }
  }

  guardar() {
    this.guardando = true;
    this.error = '';

    const peticion = this.esEdicion
      ? this.partidosService.actualizar(this.id, this.partido)
      : this.partidosService.crear(this.partido);

    peticion.subscribe({
      next: (res: any) => {
        this.partidosService.cargarTodos();
        this.router.navigate(['/partidos', res._id || this.id]);
      },
      error: () => {
        this.error = 'Error al guardar.';
        this.guardando = false;
      }
    });
  }

  cancelar() {
    this.esEdicion
      ? this.router.navigate(['/partidos', this.id])
      : this.router.navigate(['/partidos']);
  }
}
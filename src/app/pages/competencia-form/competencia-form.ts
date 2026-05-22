import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CompetenciasService } from '../../services/competencias.service';

@Component({
  selector: 'app-competencia-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './competencia-form.html',
  styleUrl: './competencia-form.css'
})
export class CompetenciaForm implements OnInit {

  esEdicion = false;
  id = '';
  guardando = false;
  error = '';

  competencia = {
    nombre: '', tipo: '', temporada: '',
    descripcion: '', imagen: '', activa: true
  };

  constructor(
    private route: ActivatedRoute,
    private competenciasService: CompetenciasService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.esEdicion = !!this.id && this.id !== 'nuevo';

    if (this.esEdicion) {
      this.competenciasService.cargarUno(this.id);
      const interval = setInterval(() => {
        const c = this.competenciasService.competenciaActual();
        if (c) {
          this.competencia = { ...c };
          clearInterval(interval);
        }
      }, 100);
    }
  }

  guardar() {
    this.guardando = true;
    this.error = '';

    const peticion = this.esEdicion
      ? this.competenciasService.actualizar(this.id, this.competencia)
      : this.competenciasService.crear(this.competencia);

    peticion.subscribe({
      next: (res: any) => {
        this.competenciasService.cargarTodos();
        this.router.navigate(['/competencias', res._id || this.id]);
      },
      error: () => {
        this.error = 'Error al guardar.';
        this.guardando = false;
      }
    });
  }

  cancelar() {
    this.esEdicion
      ? this.router.navigate(['/competencias', this.id])
      : this.router.navigate(['/competencias']);
  }
}
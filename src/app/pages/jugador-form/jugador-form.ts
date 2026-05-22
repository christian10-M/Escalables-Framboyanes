import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JugadoresService } from '../../services/jugadores.service';

@Component({
  selector: 'app-jugador-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './jugador-form.html',
  styleUrl: './jugador-form.css'
})
export class JugadorForm implements OnInit {

  esEdicion = false;
  id = '';
  guardando = false;
  error = '';
  imagenPreview = '';

  jugador: any = {
    nombre: '', apodo: '', posicion: '', dorsal: null,
    fechaNacimiento: '', nacionalidad: '', pieDominante: '',
    altura: null, peso: null, imagen: '',
    posicionesSecundarias: []
  };

  posiciones = [
    'Portero','Defensa Central','Lateral Derecho','Lateral Izquierdo',
    'Mediocampista Defensivo','Mediocampista Interior','Mediocampista Ofensivo',
    'Extremo Derecho','Extremo Izquierdo','Delantero Centro','Segunda Punta'
  ];

  constructor(
    private route: ActivatedRoute,
    private jugadoresService: JugadoresService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.esEdicion = !!this.id && this.id !== 'nuevo';

    if (this.esEdicion) {
      this.jugadoresService.cargarUno(this.id);
      // Esperar a que cargue la signal
      const interval = setInterval(() => {
        const j = this.jugadoresService.jugadorActual();
        if (j) {
          this.jugador = {
            ...j,
            posicionesSecundarias: j.posicionesSecundarias || [],
            fechaNacimiento: j.fechaNacimiento
              ? new Date(j.fechaNacimiento).toISOString().split('T')[0]
              : ''
          };
          this.imagenPreview = j.imagen || '';
          clearInterval(interval);
        }
      }, 100);
    }
  }

  togglePosSecundaria(pos: string) {
    const idx = this.jugador.posicionesSecundarias.indexOf(pos);
    if (idx === -1) {
      this.jugador.posicionesSecundarias.push(pos);
    } else {
      this.jugador.posicionesSecundarias.splice(idx, 1);
    }
  }

  tienePosSecundaria(pos: string): boolean {
    return this.jugador.posicionesSecundarias.includes(pos);
  }

  onFotoSeleccionada(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagenPreview = e.target.result;
      this.jugador.imagen = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  guardar() {
    this.guardando = true;
    this.error = '';

    const peticion = this.esEdicion
      ? this.jugadoresService.actualizar(this.id, this.jugador)
      : this.jugadoresService.crear(this.jugador);

    peticion.subscribe({
      next: (res: any) => {
        // Recargar la lista con la signal
        this.jugadoresService.cargarTodos();
        this.router.navigate(['/jugadores', res._id || this.id]);
      },
      error: () => {
        this.error = 'Error al guardar. ¿Estás logueado como admin?';
        this.guardando = false;
      }
    });
  }

  cancelar() {
    this.esEdicion
      ? this.router.navigate(['/jugadores', this.id])
      : this.router.navigate(['/jugadores']);
  }
}
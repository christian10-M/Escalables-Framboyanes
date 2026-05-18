import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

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
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.esEdicion = !!this.id && this.id !== 'nuevo';

    if (this.esEdicion) {
      this.api.getJugador(this.id).subscribe(data => {
        this.jugador = {
          ...data,
          posicionesSecundarias: data.posicionesSecundarias || [],
          fechaNacimiento: data.fechaNacimiento
            ? new Date(data.fechaNacimiento).toISOString().split('T')[0]
            : ''
        };
        this.imagenPreview = data.imagen || '';
      });
    }
  }

  // Posiciones secundarias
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

  // Subida de foto desde la computadora
  onFotoSeleccionada(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    // Convertir a base64 para preview y envío
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagenPreview = e.target.result;
      this.jugador.imagen = e.target.result; // guardamos el base64
    };
    reader.readAsDataURL(file);
  }

  guardar() {
    this.guardando = true;
    this.error = '';

    const peticion = this.esEdicion
      ? this.api.actualizarJugador(this.id, this.jugador)
      : this.api.crearJugador(this.jugador);

    peticion.subscribe({
      next: (res) => {
        this.router.navigate(['/jugadores', res._id || this.id]);
      },
      error: () => {
        this.error = 'Error al guardar. Revisa los datos.';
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
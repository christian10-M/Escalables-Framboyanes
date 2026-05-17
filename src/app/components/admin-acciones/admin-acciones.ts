import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-acciones',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-acciones.html',
  styleUrl: './admin-acciones.css'
})
export class AdminAcciones {
  @Input() rutaEditar = '';       // ej: '/jugadores/123/editar'
  @Output() eliminar = new EventEmitter<void>();

  constructor(public auth: AuthService) {}

  confirmarEliminar() {
    if (confirm('¿Seguro que quieres eliminar este elemento?')) {
      this.eliminar.emit();
    }
  }
}
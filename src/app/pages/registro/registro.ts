import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {

  nombre   = '';
  email    = '';
  password = '';
  confirmar = '';
  error    = '';
  cargando = false;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  registrarse() {
    if (this.password !== this.confirmar) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }
    this.error    = '';
    this.cargando = true;

    this.api.registro({ nombre: this.nombre, email: this.email, password: this.password })
      .subscribe({
        next: () => {
          // Auto-login después del registro
          this.api.login({ email: this.email, password: this.password }).subscribe({
            next: (res) => {
              this.auth.guardarSesion(res.token, res.rol, res.nombre);
              this.router.navigate(['/']);
            }
          });
        },
        error: (e) => {
          this.error    = e.error?.mensaje || 'Error al registrarse';
          this.cargando = false;
        }
      });
  }
}
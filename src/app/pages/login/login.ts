import { Component, ChangeDetectorRef  } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email    = '';
  password = '';
  error    = '';
  cargando = false;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  entrar() {

  // limpiar errores previos
  this.error = '';

  // ─────────────────────────────
  // VALIDACIONES FRONTEND
  // ─────────────────────────────

  if (!this.email.trim() || !this.password.trim()) {
    this.error = 'Todos los campos son obligatorios';
    return;
  }

  // validar email básico
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(this.email)) {
    this.error = 'Correo electrónico inválido';
    return;
  }

  if (this.password.length < 4) {
    this.error = 'La contraseña es demasiado corta';
    return;
  }

  // ─────────────────────────────
  // LOGIN
  // ─────────────────────────────

  this.cargando = true;

  this.api.login({
    email: this.email,
    password: this.password
  }).subscribe({

    next: (res) => {

      this.auth.guardarSesion(
        res.token,
        res.rol,
        res.nombre
      );

      const returnUrl =
        this.route.snapshot.queryParams['returnUrl'] || '/';

      this.router.navigateByUrl(returnUrl);
    },

    error: (e) => {

      console.log('ERROR LOGIN:', e);
      console.log('status:', e.status);
      console.log('e.error:', e.error);
      console.log('tipo:', typeof e.error);

      // backend respondió con mensaje
      if (e.error?.mensaje) {
        this.error = e.error.mensaje;
      }

      // servidor apagado
      else if (e.status === 0) {
        this.error = 'No se pudo conectar con el servidor';
      }

      // error genérico
      else {
        this.error = 'Ocurrió un error inesperado';
      }

      this.cargando = false;
      this.cdr.detectChanges(); 
    }

  });

}
}
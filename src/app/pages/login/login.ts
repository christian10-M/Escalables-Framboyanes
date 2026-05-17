import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {}

  entrar() {
    this.error    = '';
    this.cargando = true;
    this.api.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.auth.guardarSesion(res.token, res.rol, res.nombre);
        this.router.navigate(['/']);
      },
      error: () => {
        this.error    = 'Correo o contraseña incorrectos';
        this.cargando = false;
      }
    });
  }
}
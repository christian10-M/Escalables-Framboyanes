import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-btn-nuevo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './btn-nuevo.html',
  styleUrl: './btn-nuevo.css'
})
export class BtnNuevo {
  @Input() ruta = '';
  @Input() texto = 'Nuevo';
  constructor(public auth: AuthService) {}
}
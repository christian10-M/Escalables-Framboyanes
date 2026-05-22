import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-boton-volver',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './boton-volver.html',
  styleUrl: './boton-volver.css'
})
export class BotonVolver {

  @Input() texto = 'Volver';
  @Input() link: any[] = ['/'];
}
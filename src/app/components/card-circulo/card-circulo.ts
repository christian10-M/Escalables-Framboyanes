import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-circulo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './card-circulo.html',
  styleUrl: './card-circulo.css'
})
export class CardCirculo {
  @Input() nombre: string = '';
  @Input() imagen: string = '';
  @Input() link: string = '/';
}
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-rect',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './card-rect.html',
  styleUrl: './card-rect.css'
})
export class CardRect {
  @Input() titulo: string = '';
  @Input() detalle: string = '';
  @Input() imagen: string = '';
  @Input() link: string = '/';
}
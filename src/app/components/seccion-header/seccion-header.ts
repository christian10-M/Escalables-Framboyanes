import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-seccion-header',
  standalone: true,
  imports: [],
  templateUrl: './seccion-header.html',
  styleUrl: './seccion-header.css'
})
export class SeccionHeader {
  @Input() titulo: string = '';
  @Input() subtitulo: string = '';
}
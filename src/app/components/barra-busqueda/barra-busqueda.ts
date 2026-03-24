import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barra-busqueda',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './barra-busqueda.html',
  styleUrl: './barra-busqueda.css'
})
export class BarraBusqueda {
  @Input() placeholder: string = 'Buscar...';
  @Output() textoCambia = new EventEmitter<string>();

  texto: string = '';

  onInput() {
    this.textoCambia.emit(this.texto);
  }
}
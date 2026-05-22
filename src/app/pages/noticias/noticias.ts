import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NoticiasService } from '../../services/noticias.service';
import { AuthService } from '../../services/auth.service';
import { CardRect } from '../../components/card-rect/card-rect';
import { SeccionHeader } from '../../components/seccion-header/seccion-header';
import { BarraBusqueda } from '../../components/barra-busqueda/barra-busqueda';
import { BtnNuevo } from '../../components/btn-nuevo/btn-nuevo';

@Component({
  selector: 'app-noticias',
  standalone: true,
  imports: [RouterLink, CardRect, SeccionHeader, BarraBusqueda, BtnNuevo],
  templateUrl: './noticias.html',
  styleUrl: './noticias.css'
})
export class Noticias implements OnInit {

  filtradas: any[] = [];

  constructor(
    public noticiasService: NoticiasService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.noticiasService.cargarTodos();
    this.filtradas = this.noticiasService.noticias();
  }

  filtrar(texto: string) {
    const t = texto.toLowerCase();
    this.filtradas = this.noticiasService.noticias().filter(n =>
      n.titulo.toLowerCase().includes(t)
    );
  }
}
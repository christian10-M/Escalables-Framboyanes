import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { NoticiasService } from '../../services/noticias.service';
import { AdminAcciones } from '../../components/admin-acciones/admin-acciones';

@Component({
  selector: 'app-noticia-detalle',
  standalone: true,
  imports: [AdminAcciones, DatePipe, RouterLink],
  templateUrl: './noticia-detalle.html',
  styleUrl: './noticia-detalle.css'
})
export class NoticiaDetalle implements OnInit {

  constructor(
    private route: ActivatedRoute,
    public noticiasService: NoticiasService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.noticiasService.cargarUno(id);
  }

  eliminar() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.noticiasService.eliminar(id).subscribe(() => {
      this.router.navigate(['/noticias']);
    });
  }
}
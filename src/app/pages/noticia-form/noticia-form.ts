import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NoticiasService } from '../../services/noticias.service';

@Component({
  selector: 'app-noticia-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './noticia-form.html',
  styleUrl: './noticia-form.css'
})
export class NoticiaForm implements OnInit {

  esEdicion = false;
  id = '';
  guardando = false;
  error = '';

  noticia = {
    titulo: '', contenido: '', categoria: 'general',
    imagen: '', destacada: false
  };

  constructor(
    private route: ActivatedRoute,
    private noticiasService: NoticiasService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.esEdicion = !!this.id && this.id !== 'nuevo';

    if (this.esEdicion) {
      this.noticiasService.cargarUno(this.id);
      const interval = setInterval(() => {
        const n = this.noticiasService.noticiaActual();
        if (n) {
          this.noticia = { ...n };
          clearInterval(interval);
        }
      }, 100);
    }
  }

  guardar() {
    this.guardando = true;
    this.error = '';

    const peticion = this.esEdicion
      ? this.noticiasService.actualizar(this.id, this.noticia)
      : this.noticiasService.crear(this.noticia);

    peticion.subscribe({
      next: (res: any) => {
        this.noticiasService.cargarTodos();
        this.router.navigate(['/noticias', res._id || this.id]);
      },
      error: () => {
        this.error = 'Error al guardar.';
        this.guardando = false;
      }
    });
  }

  cancelar() {
    this.esEdicion
      ? this.router.navigate(['/noticias', this.id])
      : this.router.navigate(['/noticias']);
  }
}
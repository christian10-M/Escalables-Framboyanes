import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Jugadores } from './pages/jugadores/jugadores';
import { JugadorDetalle } from './pages/jugador-detalle/jugador-detalle';
import { JugadorForm } from './pages/jugador-form/jugador-form';
import { Partidos } from './pages/partidos/partidos';
//import { PartidoDetalle } from './pages/partido-detalle/partido-detalle';
//import { PartidoForm } from './pages/partido-form/partido-form';
import { Noticias } from './pages/noticias/noticias';
//import { NoticiaDetalle } from './pages/noticia-detalle/noticia-detalle';
//import { NoticiaForm } from './pages/noticia-form/noticia-form';
import { Competencias } from './pages/competencias/competencias';
//import { CompetenciaDetalle } from './pages/competencia-detalle/competencia-detalle';
//import { CompetenciaForm } from './pages/competencia-form/competencia-form';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Home },

  // Primero las rutas fijas, luego las de parámetro
  { path: 'jugadores',               component: Jugadores },
  { path: 'jugadores/nuevo',         component: JugadorForm },
  { path: 'jugadores/:id/editar',    component: JugadorForm },
  { path: 'jugadores/:id',           component: JugadorDetalle },

  { path: 'partidos',                component: Partidos },
  //{ path: 'partidos/nuevo',          component: PartidoForm },
  //{ path: 'partidos/:id/editar',     component: PartidoForm },
  //{ path: 'partidos/:id',            component: PartidoDetalle },

  { path: 'noticias',                component: Noticias },
  //{ path: 'noticias/nuevo',          component: NoticiaForm },
  //{ path: 'noticias/:id/editar',     component: NoticiaForm },
  //{ path: 'noticias/:id',            component: NoticiaDetalle },

  { path: 'competencias',            component: Competencias },
  //{ path: 'competencias/nuevo',      component: CompetenciaForm },
  //{ path: 'competencias/:id/editar', component: CompetenciaForm },
  //{ path: 'competencias/:id',        component: CompetenciaDetalle },

  { path: 'login',                   component: Login },
  { path: '**',                      redirectTo: '' }
];
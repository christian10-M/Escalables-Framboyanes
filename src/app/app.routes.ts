import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { Home } from './pages/home/home';
import { Jugadores } from './pages/jugadores/jugadores';
import { JugadorDetalle } from './pages/jugador-detalle/jugador-detalle';
import { JugadorForm } from './pages/jugador-form/jugador-form';
import { Partidos } from './pages/partidos/partidos';
import { PartidoDetalle } from './pages/partido-detalle/partido-detalle';
import { PartidoForm } from './pages/partido-form/partido-form';
import { Noticias } from './pages/noticias/noticias';
import { NoticiaDetalle } from './pages/noticia-detalle/noticia-detalle';
import { NoticiaForm } from './pages/noticia-form/noticia-form';
import { Competencias } from './pages/competencias/competencias';
import { CompetenciaDetalle } from './pages/competencia-detalle/competencia-detalle';
import { CompetenciaForm } from './pages/competencia-form/competencia-form';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Usuarios } from './pages/admin/usuarios/usuarios';
import { Acerca } from './pages/acerca/acerca';
import { Historia } from './pages/historia/historia';
import { Unirse } from './pages/unirse/unirse';
export const routes: Routes = [
  { path: '', component: Home },

  // Jugadores — detalle requiere login
  { path: 'jugadores',            component: Jugadores },
  { path: 'jugadores/nuevo',      component: JugadorForm,     canActivate: [adminGuard] },
  { path: 'jugadores/:id/editar', component: JugadorForm,     canActivate: [adminGuard] },
  { path: 'jugadores/:id',        component: JugadorDetalle,  canActivate: [authGuard] },

  // Partidos
  { path: 'partidos',             component: Partidos },
  { path: 'partidos/nuevo',       component: PartidoForm,     canActivate: [adminGuard] },
  { path: 'partidos/:id/editar',  component: PartidoForm,     canActivate: [adminGuard] },
  { path: 'partidos/:id',         component: PartidoDetalle,  canActivate: [authGuard] },

  // Noticias — lista pública, detalle requiere login
  { path: 'noticias',             component: Noticias },
  { path: 'noticias/nuevo',       component: NoticiaForm,     canActivate: [adminGuard] },
  { path: 'noticias/:id/editar',  component: NoticiaForm,     canActivate: [adminGuard] },
  { path: 'noticias/:id',         component: NoticiaDetalle },

  // Competencias
  { path: 'competencias',              component: Competencias },
  { path: 'competencias/nuevo',        component: CompetenciaForm,    canActivate: [adminGuard] },
  { path: 'competencias/:id/editar',   component: CompetenciaForm,    canActivate: [adminGuard] },
  { path: 'competencias/:id',          component: CompetenciaDetalle, canActivate: [authGuard] },

  // Admin
  { path: 'admin/usuarios', component: Usuarios, canActivate: [adminGuard] },

  //Footer
  { path: 'acerca',    component: Acerca },
  { path: 'historia',  component: Historia },
  { path: 'unirse',    component: Unirse },
  
  // Auth
  { path: 'login',    component: Login },
  { path: 'registro', component: Registro },
  { path: '**',       redirectTo: '' }

];
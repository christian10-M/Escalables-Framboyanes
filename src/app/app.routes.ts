import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Jugadores } from './pages/jugadores/jugadores';
import { Partidos } from './pages/partidos/partidos';
import { Noticias } from './pages/noticias/noticias';
import { Competencias } from './pages/competencias/competencias';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '',           component: Home },
  { path: 'jugadores',  component: Jugadores },
  { path: 'partidos',   component: Partidos },
  { path: 'noticias',   component: Noticias },
  { path: 'competencias', component: Competencias },
  {path:'login', component: Login},
  { path: '**',         redirectTo: '' }
];

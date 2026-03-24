import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Jugadores } from './pages/jugadores/jugadores';
import { Partidos } from './pages/partidos/partidos';
import { Noticias } from './pages/noticias/noticias';
import { Multimedia } from './pages/multimedia/multimedia';
import { Competencias } from './pages/competencias/competencias';

export const routes: Routes = [
  { path: '',           component: Home },
  { path: 'jugadores',  component: Jugadores },
  { path: 'partidos',   component: Partidos },
  { path: 'noticias',   component: Noticias },
  { path: 'multimedia', component: Multimedia },
  { path: 'competencias', component: Competencias },
  { path: '**',         redirectTo: '' }
];

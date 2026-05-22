import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  if (auth.estaLogueado()) return true;

  // Guarda la URL a la que quería ir y manda al login
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
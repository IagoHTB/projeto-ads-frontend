import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.tokenValido()) {
    auth.logout();
    return router.createUrlTree(['/login']);
  }

  const perfis = route.data['perfis'] as string[] | undefined;
  const perfil = auth.perfil();

  return perfil && perfis?.includes(perfil)
    ? true
    : router.createUrlTree(['/dashboard']);
};

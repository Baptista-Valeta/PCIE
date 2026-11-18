import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../features/auth/auth';

export const roleGuard = (perfisPermitidos: string[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const perfil = auth.user()?.perfil;

  if (perfil && perfisPermitidos.includes(perfil)) {
    return true;
  }
  return router.createUrlTree(['/login']);
};

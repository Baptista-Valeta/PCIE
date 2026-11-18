import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { roleGuard } from './core/auth/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(['ADMIN'])],
    loadChildren: () =>
      import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'professor',
    canActivate: [authGuard, roleGuard(['PROFESSOR'])],
    loadChildren: () =>
      import('./features/professor/professor.routes').then(m => m.PROFESSOR_ROUTES)
  },
  {
    path: 'encarregado',
    canActivate: [authGuard, roleGuard(['ENCARREGADO'])],
    loadChildren: () =>
      import('./features/encarregado/encarregado.routes').then(m => m.ENCARREGADO_ROUTES)
  },
  { path: '**', redirectTo: 'login' }
];

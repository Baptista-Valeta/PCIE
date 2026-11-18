import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [];
export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
    },
    {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
    },
    {
        path: 'professor',
        loadChildren: () => import('./features/professor/professor.routes').then(m => m.PROFESSOR_ROUTES)
    },
    {
        path: 'encarregado',
        loadChildren: () => import('./features/encarregado/encarregado.routes').then(m => m.ENCARREGADO_ROUTES)
    },
    { path: '**', redirectTo: 'login' }
];

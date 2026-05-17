import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () => import('./dashboard/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'sistema',
        loadComponent: () => import('./dashboard/sistema/sistema.component').then(m => m.SistemaComponent)
      },
      {
        path: 'estadisticas',
        loadComponent: () => import('./dashboard/estadisticas/estadisticas.component').then(m => m.EstadisticasComponent)
      },
      {
        path: 'alertas',
        loadComponent: () => import('./dashboard/alertas/alertas.component').then(m => m.AlertasComponent)
      },
      {
        path: 'ajustes',
        loadComponent: () => import('./dashboard/ajustes/ajustes.component').then(m => m.AjustesComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];

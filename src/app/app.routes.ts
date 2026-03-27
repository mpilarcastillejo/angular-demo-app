// Complete Angular Routes TypeScript code
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/',
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./main-navigation/main-navigation.component').then(m => m.MainNavigationComponent)
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
// Complete Angular Routes TypeScript code
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'drinks', loadComponent: () => import('./drinks/drinks.component').then(m => m.DrinksComponent) },
  { path: 'events', loadComponent: () => import('./events/events.component').then(m => m.EventsComponent) },
  { path: 'inventory', loadComponent: () => import('./inventory/inventory.component').then(m => m.InventoryComponent) },
  { path: 'reports', loadComponent: () => import('./reports/reports.component').then(m => m.ReportsComponent) },
  { path: 'shopping-list', loadComponent: () => import('./shopping-list/shopping-list.component').then(m => m.ShoppingListComponent) },
  { path: 'event-dashboard', loadComponent: () => import('./event-dashboard/event-dashboard.component').then(m => m.EventDashboardComponent) },
  { path: '**', redirectTo: '/home' }
];

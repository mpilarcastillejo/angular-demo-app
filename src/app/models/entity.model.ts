// No specific models or interfaces are needed for defining routes with lazy loading in Angular.
// However, if you need to define route configurations or related types, you can use the following:

export interface AppRoute {
  path: string;
  loadChildren: () => Promise<any>;
}

export const enum FeaturePath {
  Drinks = 'drinks',
  Events = 'events',
  Inventory = 'inventory',
  Reports = 'reports',
  ShoppingList = 'shopping-list',
  EventDashboard = 'event-dashboard'
}

// Example usage in a routing module:
// const routes: Routes = [
//   { path: '', redirectTo: '/home', pathMatch: 'full' },
//   { path: FeaturePath.Drinks, loadChildren: () => import('./features/drinks/drinks.module').then(m => m.DrinksModule) },
//   { path: FeaturePath.Events, loadChildren: () => import('./features/events/events.module').then(m => m.EventsModule) },
//   { path: FeaturePath.Inventory, loadChildren: () => import('./features/inventory/inventory.module').then(m => m.InventoryModule) },
//   { path: FeaturePath.Reports, loadChildren: () => import('./features/reports/reports.module').then(m => m.ReportsModule) },
//   { path: FeaturePath.ShoppingList, loadChildren: () => import('./features/shopping-list/shopping-list.module').then(m => m.ShoppingListModule) },
//   { path: FeaturePath.EventDashboard, loadChildren: () => import('./features/event-dashboard/event-dashboard.module').then(m => m.EventDashboardModule) },
// ];

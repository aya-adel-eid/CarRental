import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/users-page/users-page.component').then((c) => c.UsersPageComponent),
  },
  {
    path: 'userPage',
    loadComponent: () =>
      import('./pages/users-page/users-page.component').then((c) => c.UsersPageComponent),
  },
  {
    path: 'manageCars',
    loadComponent: () =>
      import('./pages/manage-cars-page/manage-cars-page.component').then(
        (c) => c.ManageCarsPageComponent,
      ),
  },
  {
    path: 'Orders',
    loadComponent: () =>
      import('./pages/orders-page/orders-page.component').then((c) => c.OrdersPageComponent),
  },
  {
    path: 'Order/:id',
    loadComponent: () =>
      import('./pages/order-details-page/order-details-page.component').then(
        (c) => c.OrderDetailsPageComponent,
      ),
  },
];

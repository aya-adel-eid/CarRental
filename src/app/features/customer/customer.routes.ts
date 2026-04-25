import { Routes } from '@angular/router';

export const CUSTOMER_ROUTES: Routes = [
  {
    path: 'ShowCars',
    loadComponent: () =>
      import('./pages/browse-cars-page/browse-cars-page.component').then(
        (c) => c.BrowseCarsPageComponent,
      ),
    title: 'Explore',
  },
  {
    path: 'ShowDetailsCar/:id',
    loadComponent: () =>
      import('./pages/show-details-car-page/show-details-car-page.component').then(
        (c) => c.ShowDetailsCarPageComponent,
      ),
    title: 'Browse DetailsCar',
  },
  {
    path: 'myOrders',
    loadComponent: () =>
      import('./pages/orders-page/orders-page.component').then((c) => c.OrdersPageComponent),
    title: 'order',
  },
  {
    path: 'installments',
    loadComponent: () =>
      import('./pages/installments-page/installments-page.component').then(
        (c) => c.InstallmentsPageComponent,
      ),
    title: 'installments',
  },
];

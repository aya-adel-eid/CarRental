import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin-page/admin-page.component').then((c) => c.AdminPageComponent),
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
];

import { Routes } from '@angular/router';
import { logGuard } from './core/guards/logged/log-guard';
import { authGuardGuard } from './core/guards/auth/auth-guard-guard';

export const routes: Routes = [
  // auth
  {
    path: '',
    canActivate: [logGuard],
    loadComponent: () =>
      import('./core/layout/auth-layout/auth-layout.component').then((c) => c.AuthLayoutComponent),
    loadChildren: () => import('./features/auth/auth.routes').then((c) => c.AUTH_ROUTES),
  },
  // customer
  {
    path: '',
    data: { role: 'customer' },
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./core/layout/customer-layout/customer-layout.component').then(
        (c) => c.CustomerLayoutComponent,
      ),
    loadChildren: () =>
      import('./features/customer/customer.routes').then((c) => c.CUSTOMER_ROUTES),
  },
  // admin
  {
    path: '',
    data: { role: 'admin' },
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./core/layout/admin-layout/admin-layout.component').then(
        (c) => c.AdminLayoutComponent,
      ),
    loadChildren: () => import('./features/admin/admin.routes').then((c) => c.ADMIN_ROUTES),
  },
  // not found
  {
    path: '**',
    loadComponent: () =>
      import('./features/NotFound/not-found-page/not-found-page.component').then(
        (c) => c.NotFoundPageComponent,
      ),
  },
];

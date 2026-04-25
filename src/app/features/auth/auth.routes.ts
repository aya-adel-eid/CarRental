import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/sign-in-page/sign-in-page.component').then((c) => c.SignInPageComponent),
    title: 'logIn',
  },
  {
    path: 'SignIn',
    loadComponent: () =>
      import('./pages/sign-in-page/sign-in-page.component').then((c) => c.SignInPageComponent),
    title: 'logIn',
  },
  {
    path: 'SignUp',
    loadComponent: () =>
      import('./pages/sign-up-page/sign-up-page.component').then((c) => c.SignUpPageComponent),
    title: 'logUp',
  },
];

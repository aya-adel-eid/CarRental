import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../../constants/Stored_Keys';
import { inject } from '@angular/core';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem(STORED_KEYS.token);

  const router = inject(Router);
  if (token) {
    return true;
  }
  return router.navigateByUrl('/SignIn');
};

import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../../constants/Stored_Keys';
import { AuthService } from '../../../features/auth/services/auth.service';
import { inject } from '@angular/core';

export const logGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem(STORED_KEYS.token);
  const role = localStorage.getItem(STORED_KEYS.role);
  const authServices = inject(AuthService);
  const router = inject(Router);
  if (token) {
    router.navigateByUrl('/ShowCars');
  }
  return true;
};

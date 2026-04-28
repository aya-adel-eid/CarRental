import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../../constants/Stored_Keys';
import { AuthService } from '../../../features/auth/services/auth.service';
import { inject } from '@angular/core';

export const logGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem(STORED_KEYS.token);
  const role = localStorage.getItem(STORED_KEYS.role);

  const router = inject(Router);
  if (token) {
    if (role === 'customer') {
      router.navigateByUrl('/ShowCars');
      console.log(role);
    } else if (role === 'admin') {
      console.log(role);
      router.navigateByUrl('/admin');
    }
  }
  return true;
};

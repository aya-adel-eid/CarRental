import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { STORED_KEYS } from '../../constants/Stored_Keys';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const plat_Id = inject(PLATFORM_ID);
  if (req.urlWithParams.includes('register')) return next(req);
  if (isPlatformBrowser(plat_Id)) {
    const token = localStorage.getItem(STORED_KEYS.token);
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    }
  }
  return next(req);
};

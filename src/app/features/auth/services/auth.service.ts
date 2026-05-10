import { inject, Injectable, signal, Signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilittes/base-http';
import { APIS_KEYS } from '../../../core/constants/Apis_Keys';
import { ILogUp } from '../interfaces/ILogUp';
import { ILogIn } from '../interfaces/ILogIn';
import { jwtDecode } from 'jwt-decode';
import { Token } from '@angular/compiler';
import { STORED_KEYS } from '../../../core/constants/Stored_Keys';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService extends BaseHttp {
  // currentUser = signal<string>('');
  router = inject(Router);
  signUp(userData: {}) {
    return this.httpClient.post<ILogUp>(`${APIS_KEYS.AUTH.logUp}`, userData);
  }
  signIn(userData: {}, role: 'customer' | 'admin') {
    const endPoint = role === 'admin' ? '/admin/login' : '/customer/login';
    return this.httpClient.post<ILogIn>(`${APIS_KEYS.AUTH.logIn}${endPoint}`, userData);
  }
  decodeToken(token: string): void | boolean {
    try {
      const tokenCode = jwtDecode(token);
      console.log(tokenCode);

      return true;
    } catch {
      // this.logOut();

      console.log(55565);
    }
  }
  logOut() {
    // this.currentUser.set('')
    this.router.navigateByUrl('/SignIn');
    localStorage.removeItem(STORED_KEYS.token);
  }
}

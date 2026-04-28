import { inject, Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilittes/base-http';
import { APIS_KEYS } from '../../../core/constants/Apis_Keys';
import { IAllUsers, User } from '../interfaces/IAllUsers';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class AdminService extends BaseHttp {
  userDetails = signal<User | null>(null);
  private readonly toaster = inject(ToastrService);
  usersData = signal<IAllUsers | null>(null);
  getAllUsers(per_page?: number, page?: number) {
    return this.httpClient
      .get<IAllUsers>(`${APIS_KEYS.ADMIN.allUsers}?per_page=${per_page}&page=${page}`)
      .subscribe({
        next: (rep) => {
          this.usersData.set(rep);
        },
        error: (error: HttpErrorResponse) => {
          this.toaster.error(error.error.message, '', {
            timeOut: 4000,
            progressBar: true,
          });
        },
      });
  }
  getUserById(id: string) {
    return this.httpClient.get<User>(`${APIS_KEYS.ADMIN.allUsers}/${id}`);
    // .subscribe({
    //   next:(resp)=>{
    // this.user.set(resp)
    //   }
    // });
  }
}

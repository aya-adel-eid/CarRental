import { inject, Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilittes/base-http';
import { APIS_KEYS } from '../../../core/constants/Apis_Keys';
import { IAllUsers, User } from '../interfaces/IAllUsers';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Car, IAllCars } from '../interfaces/IAllCars';
import { IDetailsCar } from '../../customer/interfaces/IDetalsCar';

@Injectable({
  providedIn: 'root',
})
export class AdminService extends BaseHttp {
  userDetails = signal<User | null>(null);
  private readonly toaster = inject(ToastrService);
  CarsData = signal<IAllCars | null>(null);
  allCarsAdmin = signal<Car[] | null>(null);
  usersData = signal<IAllUsers | null>(null);
  brands = signal<string[] | null>(null);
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
  }
  // cars
  getAllCars(
    isFirstLoad: boolean,
    filters?: {
      page?: number;
      per_page?: number;
      search?: string;
      brand?: string;
      min_price?: number;
      max_price?: number;
    },
  ) {
    let params = new HttpParams();

    if (filters) {
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined && val !== '') {
          params = params.set(key, String(val));
        }
      });
    }

    return this.httpClient.get<IAllCars>(`${APIS_KEYS.ADMIN.allCars}`, { params }).subscribe({
      next: (resp) => {
        this.CarsData.set(resp);
        this.allCarsAdmin.set(resp.data);
        if (isFirstLoad) {
          const uniqueBrands = [...new Set(resp.data.map((car: Car) => car.brand))];
          this.brands.set(uniqueBrands);
        }
      },
      error: (error: HttpErrorResponse) => {
        console.log(error);

        this.toaster.error(error.error.message, '', {
          timeOut: 4000,
          progressBar: true,
        });
      },
    });
  }
  getCarByID(id: string) {
    return this.httpClient.get<IDetailsCar>(`${APIS_KEYS.ADMIN.allCars}/${id}`);
  }
  deleteCarById(id: string) {
    return this.httpClient.delete(`${APIS_KEYS.ADMIN.allCars}/${id}`);
  }
  editInfoCar(id: string, edit: {}) {
    return this.httpClient.put(`${APIS_KEYS.ADMIN.allCars}/${id}`, edit);
  }
  addCar(infoCar: {}) {
    return this.httpClient.post(`${APIS_KEYS.ADMIN.allCars}`, infoCar);
  }
}

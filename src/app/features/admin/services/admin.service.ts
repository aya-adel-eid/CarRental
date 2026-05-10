import { inject, Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilittes/base-http';
import { APIS_KEYS } from '../../../core/constants/Apis_Keys';
import { IAllUsers, User } from '../component/interfaces/IAllUsers';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Car, IAllCars } from '../component/interfaces/IAllCars';
import { IDetailsCar } from '../../customer/interfaces/IDetalsCar';
import { IAllOrders, Order } from '../component/interfaces/IAllOrders';
import { OrderDetails } from '../component/interfaces/IOrderDetails';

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
  allCountry = signal<string[] | null>(null);
  allOrders = signal<IAllOrders | null>(null);
  orders = signal<Order[] | null>(null);
  getAllUsers(
    isFirstLoad: boolean,
    filters?: { per_page?: number; page?: number; text?: string; country?: string; role?: string },
  ) {
    let params = new HttpParams();

    if (filters) {
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined && val !== '') {
          params = params.set(key, String(val));
        }
      });
    }
    return this.httpClient.get<IAllUsers>(`${APIS_KEYS.ADMIN.allUsers}`, { params }).subscribe({
      next: (resp) => {
        this.usersData.set(resp);
        if (isFirstLoad) {
          const uniqueCountry = [...new Set(resp.data.map((user: User) => user.country))];
          this.allCountry.set(uniqueCountry);
        }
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
  // orders
  getAllOrders(filters?: {
    search?: string;
    user_id?: number;
    car_id?: number;
    payment_type?: string;
    payment_status?: string;
    per_page?: number;
    page?: number;
  }) {
    let params = new HttpParams();

    if (filters) {
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined && val !== '') {
          params = params.set(key, String(val));
        }
      });
    }
    return this.httpClient.get<IAllOrders>(`${APIS_KEYS.ADMIN.allOrders}`, { params }).subscribe({
      next: (resp) => {
        this.allOrders.set(resp);
        this.orders.set(resp.data);
      },
      error: (error: HttpErrorResponse) => [this.toaster.error(error.error.message)],
    });
  }
  // get order By id
  getOrderById(id: string) {
    return this.httpClient.get<OrderDetails>(`${APIS_KEYS.ADMIN.allOrders}/${id}`);
  }
  // edit status payment
  updatePaymentStatus(id: string, info: {}) {
    return this.httpClient.put<Order>(`${APIS_KEYS.ADMIN.allOrders}/${id}`, info);
  }
}

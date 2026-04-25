import { Injectable, signal } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilittes/base-http';
import { APIS_KEYS } from '../../../core/constants/Apis_Keys';
import { Car, IAllCarsData } from '../interfaces/IAllCars';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { IDetailsCar } from '../interfaces/IDetalsCar';
import { IAllOrders, Order } from '../interfaces/IAllOrders';
import { IInstallments } from '../interfaces/IInstallments';

@Injectable({
  providedIn: 'root',
})
export class CustomerService extends BaseHttp {
  allCars = signal<Car[]>([]);
  carDetails = signal<IDetailsCar | null>(null);
  allOrders = signal<IAllOrders | null>(null);
  installments = signal<IInstallments | null>(null);
  isLoading = signal<boolean>(false);
  getAllCarsBrowse(filters?: {
    page?: number;
    per_page?: number;
    search?: string;
    brand?: string;
    min_price?: number;
    max_price?: number;
  }) {
    let params = new HttpParams();

    if (filters) {
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined && val !== '') {
          params = params.set(key, String(val));
        }
      });
    }
    return this.httpClient.get<IAllCarsData>(`${APIS_KEYS.Customer.allCars}`, { params });
    // .subscribe({
    //   next: (resp) => {
    //     this.allCars.set(resp.data);
    //   },
    //   error: (error: HttpErrorResponse) => {
    //     console.log(error);
    //   },
    // });
  }
  getCarById(id: string) {
    return this.httpClient.get<IDetailsCar>(`${APIS_KEYS.Customer.allCars}/${id}`).subscribe({
      next: (resp) => {
        console.log(resp);
        this.carDetails.set(resp);
      },
    });
  }
  rendCar(infoRend: {}) {
    return this.httpClient.post(`${APIS_KEYS.Customer.order}`, infoRend);
  }
  getOrders() {
    this.isLoading.set(true);
    return this.httpClient.get<IAllOrders>(`${APIS_KEYS.Customer.order}`).subscribe({
      next: (resp) => {
        this.allOrders.set(resp);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
  getInstallments() {
    return this.httpClient.get<IInstallments>(`${APIS_KEYS.Customer.installments}`).subscribe({
      next: (resp) => {
        this.installments.set(resp);
      },
    });
  }
  payInstallments(id: number) {
    return this.httpClient.post(`${APIS_KEYS.Customer.installments}/${id}/pay`, {});
  }
}

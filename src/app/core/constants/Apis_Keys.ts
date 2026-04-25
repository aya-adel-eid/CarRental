import { environment } from '../../../environments/environment.development';

export const APIS_KEYS = {
  AUTH: {
    logUp: `${environment.baseUrl}/customer/register`,
    logIn: `${environment.baseUrl}/customer/login`,
  },
  Customer: {
    allCars: `${environment.baseUrl}/customer/cars`,
    order: `${environment.baseUrl}/customer/orders`,
    installments: `${environment.baseUrl}/customer/installments`,
  },
};

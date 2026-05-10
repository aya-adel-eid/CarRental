import { environment } from '../../../environments/environment.development';

export const APIS_KEYS = {
  AUTH: {
    logUp: `${environment.baseUrl}/customer/register`,
    logIn: `${environment.baseUrl}`,
  },
  Customer: {
    allCars: `${environment.baseUrl}/customer/cars`,
    order: `${environment.baseUrl}/customer/orders`,
    installments: `${environment.baseUrl}/customer/installments`,
  },
  ADMIN: {
    allUsers: `${environment.baseUrl}/admin/users`,
    allCars: `${environment.baseUrl}/admin/cars`,
    allOrders: `${environment.baseUrl}/admin/orders`,
  },
};

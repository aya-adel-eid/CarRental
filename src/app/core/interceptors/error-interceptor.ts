import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toasterService = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status == 0) {
        toasterService.error('no internet connection!', '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      if (error.status == 401) {
        toasterService.error('You must be logged in to access this page!', '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      if (error.status === 403) {
        toasterService.error('Access denied!', '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      if (error.status === 404) {
        toasterService.error('Not Found', '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      if (error.status === 500) {
        toasterService.error('Server Error, try again later', '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      if (error.status === 422) {
        toasterService.error(error.error.message, '', {
          progressBar: true,
          timeOut: 4000,
        });
      }
      return throwError(() => error);
    }),
  );
};

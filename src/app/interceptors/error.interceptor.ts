import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      // status 0 means the request never reached the server (it is down or offline)
      if (err.status === 0) {
        snackBar.open('Cannot reach the server. Please check it is running and try again.', 'Dismiss', {
          duration: 6000,
        });
      }
      return throwError(() => err);
    }),
  );
};
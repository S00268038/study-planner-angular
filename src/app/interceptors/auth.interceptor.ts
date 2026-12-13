import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token;

    console.log('INTERCEPTOR', req.method, req.url, 'token?', !!token, 'api:', environment.apiUrl);

  // only attach the token to our own API, never to other websites
  const request =
    token && req.url.startsWith(environment.apiUrl)
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

  return next(request).pipe(
    catchError((err) => {
      // a 401 on a normal request means the token is missing or expired.
      // A 401 from login just means a wrong password, so we leave that alone.
      if (err.status === 401 && !req.url.startsWith(`${environment.apiUrl}/auth`)) {
        auth.logout();
      }
      return throwError(() => err);
    }),
  );
};
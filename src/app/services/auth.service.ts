import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginUserDto, RegisterUserDto, User } from '../models/user.model';

interface AuthResponse {
  token: string;
}

interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  iat: number;
  exp: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private http = inject(HttpClient);
  private router = inject(Router);

  // private, writable: only this service can change them
  private readonly _token = signal<string | null>(null);
  private readonly _currentUser = signal<User | null>(null);

  // public, read-only: components can look but not touch
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);

  private expiryTimer?: ReturnType<typeof setTimeout>;

  get token(): string | null {
    return this._token();
  }

  register(user: RegisterUserDto): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, user);
  }

  login(credentials: LoginUserDto): Observable<void> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((res) => this.setSession(res.token)),
      map(() => undefined),
    );
  }

  logout(): void {
    clearTimeout(this.expiryTimer);
    this._token.set(null);
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private setSession(token: string): void {
    const payload = this.decodeToken(token);
    this._token.set(token);
    this._currentUser.set({ _id: payload.sub, name: payload.name, email: payload.email });
    this.startExpiryTimer(payload.exp);
  }

  // a token is three parts joined by dots; the middle part holds the details
  private decodeToken(token: string): TokenPayload {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64)) as TokenPayload;
  }

  // log the user out automatically when the token runs out
  private startExpiryTimer(exp: number): void {
    const msLeft = exp * 1000 - Date.now();
    clearTimeout(this.expiryTimer);
    this.expiryTimer = setTimeout(() => this.logout(), msLeft);
  }
}
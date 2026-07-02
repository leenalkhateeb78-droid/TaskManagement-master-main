import { Injectable } from '@angular/core';
import { Observable, of, delay, tap, throwError } from 'rxjs';
import { LoginRequest, SignupRequest, AuthResponse } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'auth_token';
  private mockUsers: { username: string; email: string; password: string }[] = [];

  signup(data: SignupRequest): Observable<AuthResponse> {
    const exists = this.mockUsers.some(u => u.email === data.email || u.username === data.username);
    if (exists) {
      return throwError(() => ({ error: { message: 'Email or username already exists' } })).pipe(delay(500));
    }
    this.mockUsers.push(data as any);
    const fakeToken = 'mock-token-' + btoa(data.email) + '-' + Date.now();
    return of({ token: fakeToken }).pipe(
      delay(500),
      tap(res => this.setToken(res.token))
    );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    const user = this.mockUsers.find(u => u.email === data.email && u.password === data.password);
    if (!user && this.mockUsers.length > 0) {
      return throwError(() => ({ error: { message: 'Invalid email or password' } })).pipe(delay(500));
    }
    const fakeToken = 'mock-token-' + btoa(data.email) + '-' + Date.now();
    return of({ token: fakeToken }).pipe(
      delay(500),
      tap(res => this.setToken(res.token))
    );
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }
}

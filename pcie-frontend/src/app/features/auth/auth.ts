import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    user: {
      id: number;
      nome: string;
      perfil: 'ADMIN' | 'PROFESSOR' | 'ENCARREGADO';
    };
  };
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly TOKEN_KEY = 'pcie_token';
  private readonly USER_KEY = 'pcie_user';

  token = signal<string | null>(localStorage.getItem(this.TOKEN_KEY));
  user = signal<LoginResponse['data']['user'] | null>(
    JSON.parse(localStorage.getItem(this.USER_KEY) ?? 'null')
  );

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(res => {
          localStorage.setItem(this.TOKEN_KEY, res.data.token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(res.data.user));
          this.token.set(res.data.token);
          this.user.set(res.data.user);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.token.set(null);
    this.user.set(null);
  }

  isAuthenticated(): boolean {
    return !!this.token();
  }
}
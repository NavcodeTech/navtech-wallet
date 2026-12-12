
import { computed, Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../api/api-const';
import { AuthTokenService } from './auth-token.service';
import {
  LoginRequest,
  SignupRequest,
  AuthResponse
} from '../../features/auth/models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private tokenService = inject(AuthTokenService);

  private readonly baseUrl = environment.authApiUrl;
  readonly authenticated = computed(() => this.tokenService.isAuthenticated());

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/auth/login`,
      request
    ).pipe(
      tap(response => this.saveTokenFromResponse(response))
    );
  }

  signup(request: SignupRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/auth/register`,
      request
    );
  }

  logout(): void {
    this.tokenService.removeToken();
  }

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  private saveTokenFromResponse(response: AuthResponse): void {
    const token = response.accessToken ?? response.token;

    if (!token) {
      throw new Error(
        'Authentication response did not contain a JWT token'
      );
    }

    this.tokenService.saveToken(token);
  }
}

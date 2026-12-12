
import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthTokenService {

  private readonly TOKEN_KEY = 'navtech_access_token';
  private readonly token = signal<string | null>(sessionStorage.getItem(this.TOKEN_KEY));
  readonly authenticated = computed(() => this.token() !== null);

  getToken(): string | null {
    return this.token();
  }

  saveToken(token: string): void {
    sessionStorage.setItem(this.TOKEN_KEY, token);
    this.token.set(token);
  }

  removeToken(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
    this.token.set(null);
  }

  isAuthenticated(): boolean {
    return this.authenticated();
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, RefreshTokenRequest, RefreshTokenResponse, User } from '../models/auth.model';
import { TokenService } from './token.service';
import { API_BASE_URL } from '../constants/api';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = API_BASE_URL;
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.checkAuthState();
  }

  // verifier etat authentification au demarrage de l appli
  private checkAuthState(): void {
    if (this.tokenService.hasValidToken()) {
      const user = this.tokenService.getUser();
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(user);
    } else {
      this.logout();
    }
  }

 
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/admin-login`, credentials)
      .pipe(
        tap(response => {
          if (response.code === 200) {
            this.handleLoginSuccess(response);
          }
        }),
        catchError(error => {
          console.error('Login error:', error);
          return throwError(() => error);
        })
      );
  }

  
  refreshToken(): Observable<RefreshTokenResponse> {
    const refreshToken = this.tokenService.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    const request: RefreshTokenRequest = { refresh_token: refreshToken };
    return this.http.post<RefreshTokenResponse>(`${this.baseUrl}/token/refresh`, request)
      .pipe(
        tap(response => {
          this.handleRefreshSuccess(response);
        }),
        catchError(error => {
          console.error('Refresh token error:', error);
          this.logout();
          return throwError(() => error);
        })
      );
  }

  
  logout(): void {
    this.tokenService.clearAll();
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  
  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.roles.includes(role) : false;
  }

  
  hasAnyRole(roles: string[]): boolean {
    const user = this.currentUserSubject.value;
    if (!user) return false;
    
    return roles.some(role => user.roles.includes(role));
  }

 
  getCurrentToken(): string | null {
    return this.tokenService.getToken();
  }

  
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

 
  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }


  private handleLoginSuccess(response: LoginResponse): void {
    // stockage token
    this.tokenService.setToken(response.token);
    this.tokenService.setRefreshToken(response.refresh_token);
    
    const user = this.decodeToken(response.token);
    this.tokenService.setUser(user);
    
    // mise a jour des observables
    this.isAuthenticatedSubject.next(true);
    this.currentUserSubject.next(user);
    this.router.navigate(['/dashboard']);
  }


  private handleRefreshSuccess(response: RefreshTokenResponse): void {
    this.tokenService.setToken(response.token);
    this.tokenService.setRefreshToken(response.refresh_token);
    
    const user = this.decodeToken(response.token);
    this.tokenService.setUser(user);
    
    this.isAuthenticatedSubject.next(true);
    this.currentUserSubject.next(user);
  }

  
  private decodeToken(token: string): User {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        email: payload.email,
        roles: payload.roles || []
      };
    } catch (error) {
      console.error('Error decoding token:', error);
      return { email: '', roles: [] };
    }
  }

  
  startTokenRefreshInterval(): void {
    // refresh le token 5 minutes avant expiration
    setInterval(() => {
      if (this.tokenService.hasValidToken()) {
        const token = this.tokenService.getToken();
        if (token) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const expiry = payload.exp * 1000;
            const now = Date.now();
            const fiveMinutes = 5 * 60 * 1000;
            
            if (expiry - now <= fiveMinutes) {
              this.refreshToken().subscribe({
                error: () => this.logout()
              });
            }
          } catch (error) {
            console.error('Error checking token expiry:', error);
          }
        }
      }
    }, 60000); 
  }
}
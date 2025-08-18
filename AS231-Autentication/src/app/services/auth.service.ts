import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, map, tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

export interface User {
  id?: string;
  email: string;
  role: 'CLIENT' | 'ADMIN';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  email: string;
  role: 'CLIENT' | 'ADMIN';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private readonly API_URL = environment.authEndpoint;
  private platformId = inject(PLATFORM_ID);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Solo verificar localStorage en el navegador
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = this.getFromStorage('currentUser');
      const savedToken = this.getFromStorage('authToken');
      if (savedUser && savedToken) {
        this.currentUserSubject.next(savedUser);
      }
    }
  }

  private getFromStorage(key: string): any {
    if (isPlatformBrowser(this.platformId)) {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
    return null;
  }

  private setToStorage(key: string, value: any): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }

  private removeFromStorage(key: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(key);
    }
  }

  login(credentials: LoginCredentials): Observable<{ success: boolean; message: string; user?: User }> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<LoginResponse>(this.API_URL, credentials, { headers })
      .pipe(
        map(response => {
          if (response.success && response.token) {
            // Crear objeto usuario desde la respuesta
            const user: User = {
              email: response.email,
              role: response.role
            };
            
            // Guardar usuario y token en localStorage
            this.currentUserSubject.next(user);
            this.setToStorage('currentUser', user);
            this.setToStorage('authToken', response.token);
            
            return {
              success: true,
              message: response.message,
              user: user
            };
          } else {
            return {
              success: false,
              message: response.message || 'Error en el login'
            };
          }
        }),
        catchError(error => {
          console.error('Error en login:', error);
          let errorMessage = 'Error de conexión. Inténtalo de nuevo.';
          
          if (error.status === 401) {
            errorMessage = 'Credenciales incorrectas';
          } else if (error.status === 404) {
            errorMessage = 'Usuario no encontrado';
          } else if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          return throwError(() => ({ success: false, message: errorMessage }));
        })
      );
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.removeFromStorage('currentUser');
    this.removeFromStorage('authToken');
    this.router.navigate(['/login']);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getAuthToken(): string | null {
    return this.getFromStorage('authToken');
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null && this.getAuthToken() !== null;
  }

  hasRole(role: 'CLIENT' | 'ADMIN'): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  isClient(): boolean {
    return this.hasRole('CLIENT');
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  // Método para verificar si el token sigue siendo válido
  checkAuthStatus(): Observable<boolean> {
    const token = this.getAuthToken();
    if (!token) {
      return new Observable(observer => {
        observer.next(false);
        observer.complete();
      });
    }

    // Aquí podrías hacer una llamada a un endpoint de verificación de token
    // Por ahora, simplemente verificamos si existe el token
    return new Observable(observer => {
      observer.next(true);
      observer.complete();
    });
  }
}

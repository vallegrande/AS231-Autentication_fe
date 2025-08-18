import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, LoginCredentials } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // Si ya está autenticado, redirigir según el rol
    if (this.authService.isAuthenticated()) {
      this.redirectBasedOnRole();
    }
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const credentials: LoginCredentials = this.loginForm.value;

      this.authService.login(credentials).subscribe({
        next: (response) => {
          if (response.success && response.user) {
            this.successMessage = '¡Login exitoso! Redirigiendo...';
            // Pequeño delay para mostrar el mensaje de éxito
            setTimeout(() => {
              this.redirectBasedOnRole();
            }, 1000);
          } else {
            this.errorMessage = response.message || 'Error en el login';
          }
        },
        error: (error) => {
          console.error('Error en login:', error);
          this.errorMessage = error.message || 'Error de conexión. Verifica que la API esté ejecutándose en localhost:8080';
        },
        complete: () => {
          this.isLoading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private redirectBasedOnRole(): void {
    if (this.authService.isClient()) {
      this.router.navigate(['/client']);
    } else if (this.authService.isAdmin()) {
      this.router.navigate(['/admin']);
    } else {
      // Si no tiene rol específico, redirigir al login
      this.router.navigate(['/login']);
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  getErrorMessage(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName === 'email' ? 'El email' : 'La contraseña'} es requerido`;
      }
      if (field.errors['email']) {
        return 'Ingresa un email válido';
      }
      if (field.errors['minlength']) {
        return 'La contraseña debe tener al menos 6 caracteres';
      }
    }
    return '';
  }

  // Métodos para obtener usuarios de prueba (mantener para desarrollo)
  loginAsClient(): void {
    this.loginForm.patchValue({
      email: 'cliente@techtrend.com',
      password: 'password123'
    });
  }

  loginAsAdmin(): void {
    this.loginForm.patchValue({
      email: 'LeoMessi@techtrend.com',
      password: 'LeoMessi2025'
    });
  }
}

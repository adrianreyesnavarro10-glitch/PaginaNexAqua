import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email    = '';
  password = '';
  loading  = false;
  error    = '';
  showPass = false;

  constructor(private auth: AuthService, private router: Router) {}

  async onSubmit() {
    if (!this.email || !this.password) {
      this.error = 'Por favor ingresa tu correo y contraseña.';
      return;
    }
    this.loading = true;
    this.error   = '';
    try {
      await this.auth.login(this.email, this.password);
    } catch (e: any) {
      this.error = e.message || 'Error al iniciar sesión. Intenta de nuevo.';
    } finally {
      this.loading = false;
    }
  }

  goHome() { this.router.navigate(['/']); }
}

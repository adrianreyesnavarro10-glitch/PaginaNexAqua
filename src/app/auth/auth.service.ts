import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  invernadero: string;
  photoURL?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  // ── Señal reactiva del usuario actual ─────────────────────────────────────
  currentUser = signal<User | null>(null);
  isLoggedIn = signal<boolean>(false);

  constructor(private router: Router) {
    // Restaurar sesión desde localStorage (mock)
    const stored = localStorage.getItem('nexaqua_user');
    if (stored) {
      const user = JSON.parse(stored);
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
    }
  }

  // ── Login simulado — reemplaza este método con Firebase Auth ──────────────
  // Para conectar Firebase:
  // import { signInWithEmailAndPassword } from 'firebase/auth';
  // return signInWithEmailAndPassword(auth, email, password);
  async login(email: string, password: string): Promise<void> {
    // Simulación de delay de red
    await new Promise(res => setTimeout(res, 1200));

    // Validación mock — reemplazar con Firebase
    if (!email || !password) throw new Error('Credenciales requeridas');
    if (password.length < 6) throw new Error('Contraseña incorrecta');

    const user: User = {
      uid: 'mock-uid-001',
      email,
      displayName: email.split('@')[0].replace(/[._]/g, ' '),
      invernadero: 'Invernadero Sabora',
    };

    localStorage.setItem('nexaqua_user', JSON.stringify(user));
    this.currentUser.set(user);
    this.isLoggedIn.set(true);
    this.router.navigate(['/dashboard']);
  }

  // ── Logout ────────────────────────────────────────────────────────────────
  async logout(): Promise<void> {
    localStorage.removeItem('nexaqua_user');
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/']);
  }

  // ── Guard helper ──────────────────────────────────────────────────────────
  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }
}

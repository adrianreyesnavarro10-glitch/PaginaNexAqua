import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  today = new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  user = computed(() => this.auth.currentUser());

  constructor(private auth: AuthService) {}

  logout() { this.auth.logout(); }

  navItems = [
    { path: 'home',         label: 'Inicio',        icon: 'home'   },
    { path: 'sistema',      label: 'Sistema',        icon: 'system' },
    { path: 'estadisticas', label: 'Estadísticas',   icon: 'chart'  },
    { path: 'alertas',      label: 'Alertas',        icon: 'bell', badge: true },
    { path: 'ajustes',      label: 'Ajustes',        icon: 'gear'   },
  ];
}

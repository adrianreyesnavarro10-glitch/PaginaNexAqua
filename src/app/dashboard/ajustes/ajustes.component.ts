import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-ajustes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ajustes.component.html',
  styleUrls: ['./ajustes.component.scss']
})
export class AjustesComponent {

  user = computed(() => this.auth.currentUser());

  // Perfil editable
  profile = {
    displayName: this.auth.currentUser()?.displayName || '',
    email:       this.auth.currentUser()?.email || '',
    invernadero: this.auth.currentUser()?.invernadero || '',
    telefono:    '+52 312 000 0000',
    rol:         'Administrador',
  };

  // Preferencias de notificaciones
  notifPrefs = [
    { key:'email',    label:'Alertas por correo electrónico', desc:'Recibe un email cuando se dispare una alerta crítica.',      active:true  },
    { key:'push',     label:'Notificaciones push',            desc:'Notificaciones en tiempo real en tu dispositivo móvil.',      active:true  },
    { key:'sms',      label:'Alertas por SMS',                desc:'Mensaje de texto para alertas críticas sin acceso a internet.',active:false },
    { key:'weekly',   label:'Reporte semanal',                desc:'Resumen de la semana cada lunes a las 8:00 AM.',               active:true  },
    { key:'ai',       label:'Resumen IA diario',              desc:'El motor IA te envía un resumen del estado del sistema.',     active:true  },
  ];

  // Umbrales de alerta (duplicados aquí como preferencia del usuario)
  alertLevels = [
    { param:'Gravedad mínima para notificar', options:['Solo críticas','Críticas y advertencias','Todas'], selected:'Críticas y advertencias' },
    { param:'Silencio nocturno', options:['Desactivado','22:00 – 06:00','23:00 – 07:00'], selected:'22:00 – 06:00' },
  ];

  savedProfile = false;
  savedNotif   = false;
  activeTab: 'perfil' | 'notificaciones' | 'invernadero' = 'perfil';

  // Datos del invernadero
  invernaderoData = {
    nombre:       'Invernadero Sabora',
    ubicacion:    'Zamora de Hidalgo, Michoacán',
    superficie:   '4,200',
    cultivo:      'Jitomate Cherry',
    nodos:        4,
    plan:         'Pro',
  };

  constructor(private auth: AuthService) {}

  saveProfile() {
    this.savedProfile = true;
    setTimeout(() => this.savedProfile = false, 2500);
  }

  saveNotif() {
    this.savedNotif = true;
    setTimeout(() => this.savedNotif = false, 2500);
  }

  logout() { this.auth.logout(); }
}

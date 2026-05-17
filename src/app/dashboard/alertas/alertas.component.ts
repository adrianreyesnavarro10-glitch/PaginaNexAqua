import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Alerta {
  id: number;
  level: 'critical' | 'warn' | 'ok';
  name: string;
  node: string;
  time: string;
  desc: string;
  resolved: boolean;
  category: string;
}

@Component({
  selector: 'app-alertas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alertas.component.html',
  styleUrls: ['./alertas.component.scss']
})
export class AlertasComponent {

  filterLevel: 'all' | 'critical' | 'warn' | 'ok' = 'all';
  filterResolved = false;

  alerts: Alerta[] = [
    { id:1,  level:'critical', name:'Temperatura elevada',       node:'Nodo 2 – Campo',          time:'Hace 12 min', desc:'La temperatura superó el umbral de 25°C. Posible problema de ventilación o fallo de sensor de enfriamiento.', resolved:false, category:'Temperatura' },
    { id:2,  level:'warn',     name:'TDS en aumento',            node:'Línea principal',          time:'Hace 1 h',    desc:'Los sólidos disueltos registran 480 ppm, acercándose al límite configurado de 500 ppm. Considera filtrar el agua.', resolved:false, category:'Calidad' },
    { id:3,  level:'warn',     name:'Batería baja — Nodo 3',     node:'Reserva Norte',            time:'Hace 2 h',    desc:'El nivel de batería del nodo ha caído a 12%. El dispositivo podría desconectarse pronto.', resolved:false, category:'Hardware' },
    { id:4,  level:'critical', name:'Nodo 3 sin señal',          node:'Reserva Norte',            time:'Hace 2 h',    desc:'El nodo no responde desde hace más de 1 hora. Revisa conectividad WiFi o alimentación del dispositivo.', resolved:false, category:'Conectividad' },
    { id:5,  level:'ok',       name:'pH normalizado',            node:'Nodo 1 – Invernadero',     time:'Hace 3 h',    desc:'El nivel de acidez regresó al rango óptimo (6.5–7.2) tras el ajuste automático del sistema de dosificación.', resolved:true,  category:'Calidad' },
    { id:6,  level:'ok',       name:'Caudal restaurado',         node:'Válvula Principal',        time:'Hace 5 h',    desc:'El flujo de agua ha vuelto al nivel normal tras la reapertura de la válvula principal.', resolved:true,  category:'Caudal' },
    { id:7,  level:'warn',     name:'Nivel cisterna bajo',       node:'Cisterna Central',        time:'Hace 6 h',    desc:'El nivel de agua en la cisterna está en 20%, igual al umbral mínimo configurado. Considera abastecer pronto.', resolved:false, category:'Nivel' },
    { id:8,  level:'ok',       name:'Sensor TDS calibrado',      node:'Nodo 2 – Campo',          time:'Ayer 18:30',  desc:'El sensor de sólidos disueltos fue calibrado automáticamente con los valores de referencia actualizados.', resolved:true,  category:'Calidad' },
  ];

  get filtered(): Alerta[] {
    return this.alerts.filter(a => {
      if (!this.filterResolved && a.resolved) return false;
      if (this.filterLevel !== 'all' && a.level !== this.filterLevel) return false;
      return true;
    });
  }

  get activeCount()   { return this.alerts.filter(a => !a.resolved).length; }
  get criticalCount() { return this.alerts.filter(a => a.level === 'critical' && !a.resolved).length; }

  resolve(alert: Alerta) { alert.resolved = true; }

  levelLabel(l: string): string {
    return l === 'critical' ? 'Crítica' : l === 'warn' ? 'Advertencia' : 'Resuelta';
  }
}

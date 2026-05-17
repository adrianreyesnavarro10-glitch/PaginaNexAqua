import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit, OnDestroy {

  constructor(private router: Router) {}

  menuOpen = false;
  private counterInterval: any;

  counters = [
    { label: 'Litros monitoreados hoy', target: 284500, current: 0, suffix: '' },
    { label: 'Usuarios activos',        target: 148,    current: 0, suffix: '' },
    { label: 'Ahorro promedio de agua', target: 31,     current: 0, suffix: '%' },
    { label: 'Uptime del sistema',      target: 97,     current: 0, suffix: '%' },
  ];

  features = [
    {
      icon: 'water',
      title: 'Monitoreo en tiempo real',
      desc: 'Visualiza caudal, pH, TDS y temperatura de cada nodo al instante desde cualquier dispositivo.'
    },
    {
      icon: 'ai',
      title: 'Inteligencia artificial integrada',
      desc: 'Nuestro motor IA analiza patrones y genera alertas predictivas antes de que ocurra una falla.'
    },
    {
      icon: 'valve',
      title: 'Control de válvulas remoto',
      desc: 'Activa, pausa o ajusta el flujo de riego desde la app sin estar físicamente en el campo.'
    },
    {
      icon: 'scale',
      title: 'Escalabilidad Plug & Play',
      desc: 'Agrega nodos y módulos a tu red sin configuraciones complejas. Crece a tu propio ritmo.'
    },
    {
      icon: 'alert',
      title: 'Alertas inteligentes',
      desc: 'Notificaciones clasificadas por gravedad con recomendaciones concretas de acción inmediata.'
    },
    {
      icon: 'chart',
      title: 'Estadísticas e historial',
      desc: 'Accede al historial completo de tus parámetros y genera reportes para tomar mejores decisiones.'
    },
  ];

  testimonials = [
    { initials: 'MC', name: 'María C.', role: 'Agricultora · Jalisco',     text: 'Las alertas me salvaron un cultivo completo. NexAquA detectó la falla antes que yo.', bg: '#E6F1FB', color: '#0C447C' },
    { initials: 'RG', name: 'Roberto G.', role: 'Ing. Agrónomo · Sinaloa', text: 'Conecté mis sensores en menos de una hora. Las gráficas son muy claras y el control remoto es increíble.', bg: '#EAF3DE', color: '#27500A' },
    { initials: 'LP', name: 'Lourdes P.', role: 'Productora · Sonora',     text: 'Redujimos el consumo de agua en un 28% el primer mes. La inversión se pagó sola.', bg: '#FAEEDA', color: '#633806' },
  ];

  modules = [
    {
      name: 'Módulo Básico',
      price: '$3,800',
      currency: 'MXN',
      highlight: false,
      includes: [
        'Nodo de control central',
        'Caudalímetro integrado',
        'Sistema de control de válvulas y bomba',
        'Flotador de nivel',
      ],
      cta: 'Comprar básico',
    },
    {
      name: 'Módulo Especializado',
      price: '$6,800',
      currency: 'MXN',
      highlight: true,
      includes: [
        'Todo el kit básico incluido',
        'Sensor de pH',
        'Sensor de turbidez',
        'Sensor de TDS (sólidos disueltos)',
        'Sensor de temperatura',
        'Sensor de nivel avanzado',
      ],
      cta: 'Comprar especializado',
    },
  ];

  pricingPlans = [
    {
      name: 'Gratis',
      price: '$0',
      period: '/ mes',
      desc: 'Monitoreo en tiempo real, automatización y acceso a nuestra IA para hasta 3 módulos.',
      features: ['Hasta 3 módulos IoT', 'Dashboard en tiempo real', 'IA Aria básica', 'Alertas automáticas', 'Historial 30 días'],
      cta: 'Empezar ahora',
      highlight: false
    },
    {
      name: 'Plan Pro',
      price: '$600',
      period: '/ mes',
      desc: 'Gestión avanzada con análisis de contaminantes, optimización por IA y panel empresarial.',
      features: ['Módulos ilimitados', 'IA Aria completa', 'Análisis de contaminantes', 'Optimización automática', 'Panel empresarial', 'Soporte prioritario'],
      cta: 'Prueba gratuita',
      highlight: true
    },
    {
      name: 'Plan Total',
      price: '$2,500',
      period: '/ mes',
      desc: 'Solución integral con mantenimiento completo, asesoría experta y módulos ilimitados.',
      features: ['Todo lo de Pro', 'Mantenimiento completo', 'Asesoría experta dedicada', 'Integración ERP/SCADA', 'SLA garantizado 99.9%', 'Instalación incluida'],
      cta: 'Hablar con ventas',
      highlight: false
    }
  ];

  ngOnInit() {
    this.animateCounters();
  }

  animateCounters() {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    this.counterInterval = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);

      this.counters = this.counters.map(c => ({
        ...c,
        current: Math.round(c.target * eased)
      }));

      if (step >= steps) clearInterval(this.counterInterval);
    }, interval);
  }

  goToLogin()   { this.router.navigate(['/login']); }
  toggleMenu()  { this.menuOpen = !this.menuOpen; }

  ngOnDestroy() {
    if (this.counterInterval) clearInterval(this.counterInterval);
  }
}

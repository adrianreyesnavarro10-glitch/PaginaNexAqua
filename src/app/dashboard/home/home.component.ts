import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private chart: Chart | null = null;
  private interval: any;
  activeTab = 'caudal';

  metrics = [
    { name:'Caudal en vivo',    value:'1,200', unit:' L/h',  status:'ok',    statusLabel:'Normal',  iconBg:'#e0f2fe', delta:'↑ 2.4% vs ayer',    deltaUp:true,  sparkColor:'#0ea5e9', sparkline:'0,30 20,20 40,25 60,15 80,18 100,10 120,14' },
    { name:'Nivel de acidez',   value:'6.8',   unit:' pH',   status:'ok',    statusLabel:'Normal',  iconBg:'#dcfce7', delta:'↑ 0.1 esta semana',  deltaUp:true,  sparkColor:'#22c55e', sparkline:'0,28 20,26 40,22 60,20 80,22 100,24 120,20' },
    { name:'Sólidos disueltos', value:'480',   unit:' ppm',  status:'warn',  statusLabel:'Revisar', iconBg:'#fef9c3', delta:'↑ 15 ppm vs ayer',   deltaUp:false, sparkColor:'#eab308', sparkline:'0,30 20,28 40,24 60,22 80,18 100,14 120,10' },
    { name:'Temperatura',       value:'23.2',  unit:' °C',   status:'alert', statusLabel:'Elevada', iconBg:'#fee2e2', delta:'↑ 4°C vs semana',    deltaUp:false, sparkColor:'#ef4444', sparkline:'0,34 20,30 40,26 60,22 80,16 100,10 120,4'  },
  ];

  tabs = [
    { key:'caudal', label:'Caudal'       },
    { key:'ph',     label:'pH'           },
    { key:'tds',    label:'TDS'          },
    { key:'temp',   label:'Temperatura'  },
  ];

  chartData: Record<string, any> = {
    caudal: { label:'Caudal (L/h)',        data:[1150,1180,1220,1200,1190,1210,1200], color:'#0ea5e9' },
    ph:     { label:'pH',                  data:[6.6,6.7,6.8,6.9,6.8,6.7,6.8],       color:'#22c55e' },
    tds:    { label:'TDS (ppm)',            data:[420,435,448,460,468,475,480],         color:'#eab308' },
    temp:   { label:'Temperatura (°C)',    data:[19.1,19.8,20.5,21.3,22.0,22.8,23.2], color:'#ef4444' },
  };

  valves = [
    { name:'Válvula Principal',   flow:'1,200 L/h', open:true,  color:'#0ea5e9' },
    { name:'Válvula B – Sector 2', flow:'430 L/h',  open:true,  color:'#22c55e' },
    { name:'Válvula C – Reserva', flow:'0 L/h',     open:false, color:'#94a3b8' },
  ];

  alerts = [
    { level:'critical', name:'Temperatura elevada — Nodo 2',      time:'Hace 12 min', desc:'La temperatura superó el umbral de 22°C. Posible fuga o cambio climático.' },
    { level:'warn',     name:'TDS en aumento — Línea principal',  time:'Hace 1 h',    desc:'Los sólidos disueltos registran 480 ppm, cerca del límite de 500 ppm.'    },
    { level:'ok',       name:'pH normalizado — Nodo 1',           time:'Hace 3 h',    desc:'Nivel de acidez regresó al rango óptimo (6.5–7.2) tras ajuste automático.' },
  ];

  ratingBars = [
    { stars:5, pct:78, count:115 },
    { stars:4, pct:14, count:21  },
    { stars:3, pct:5,  count:8   },
    { stars:2, pct:2,  count:3   },
    { stars:1, pct:1,  count:1   },
  ];

  reviews = [
    { initials:'MC', name:'María C.',   role:'Agricultora · Jalisco',  text:'Las alertas me salvaron un cultivo completo. Detectó la falla antes que yo.', avatarBg:'#e0f2fe', avatarColor:'#0369a1' },
    { initials:'RG', name:'Roberto G.', role:'Ing. Agrónomo',          text:'Conecté mis sensores en menos de una hora. Las gráficas son muy claras.',      avatarBg:'#dcfce7', avatarColor:'#15803d' },
    { initials:'LP', name:'Lourdes P.', role:'Productora · Sonora',    text:'Redujimos el consumo de agua en un 28% el primer mes.',                        avatarBg:'#fef9c3', avatarColor:'#854d0e' },
  ];

  stars = [1,2,3,4,5];

  nodesStatus = [
    { id:'N-01', name:'Invernadero Principal', online:true,  battery:97, signal:4 },
    { id:'N-02', name:'Sector B – Campo',      online:true,  battery:74, signal:3 },
    { id:'N-03', name:'Reserva Norte',         online:false, battery:12, signal:0 },
    { id:'N-04', name:'Cisterna Central',      online:true,  battery:88, signal:4 },
  ];

  waterQualityIndex = 92;
  lastUpdated = 'Hace 2 min';

  ngAfterViewInit() {
    setTimeout(() => this.buildChart(), 100);
    this.interval = setInterval(() => this.animateMetrics(), 4000);
  }

  buildChart() {
    const canvas = document.getElementById('histChart') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.chart) this.chart.destroy();
    const d = this.chartData[this.activeTab];
    this.chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Lun','Mar','Mié','Jue','Vie','Sáb','Hoy'],
        datasets: [{ label: d.label, data: d.data, borderColor: d.color, backgroundColor: d.color+'15', borderWidth: 2.5, pointRadius: 5, pointBackgroundColor: '#fff', pointBorderColor: d.color, pointBorderWidth: 2, fill: true, tension: 0.44 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: { duration: 500 },
        plugins: { legend: { display: false }, tooltip: { backgroundColor:'#0f172a', titleColor:'#94a3b8', bodyColor:'#f1f5f9', padding:10, cornerRadius:8 } },
        scales: {
          x: { grid: { color:'rgba(148,163,184,0.1)' }, ticks: { color:'#94a3b8', font:{ size:11 } } },
          y: { grid: { color:'rgba(148,163,184,0.1)' }, ticks: { color:'#94a3b8', font:{ size:11 } } }
        }
      }
    });
  }

  switchTab(key: string) { this.activeTab = key; this.buildChart(); }

  animateMetrics() {
    const fl = [
      { i:0, min:1180, max:1230, fmt:(v:number) => Math.round(v).toLocaleString('es-MX') },
      { i:1, min:6.5,  max:7.1,  fmt:(v:number) => v.toFixed(1)                          },
      { i:2, min:470,  max:495,  fmt:(v:number) => Math.round(v).toString()               },
      { i:3, min:22.8, max:23.8, fmt:(v:number) => v.toFixed(1)                           },
    ];
    fl.forEach(f => {
      const val = f.min + Math.random() * (f.max - f.min);
      this.metrics[f.i].value = f.fmt(val);
    });
  }

  ngOnDestroy() {
    if (this.chart) this.chart.destroy();
    if (this.interval) clearInterval(this.interval);
  }
}

import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.scss']
})
export class EstadisticasComponent implements AfterViewInit, OnDestroy {
  private growthChart: Chart | null = null;
  private aiChart:     Chart | null = null;

  kpis = [
    { value:'31%',  label:'Reducción promedio en consumo de agua', delta:'↑ vs riego tradicional',   positive:true  },
    { value:'$18k', label:'Ahorro anual estimado por invernadero',  delta:'↑ en costos operativos',   positive:true  },
    { value:'4.2x', label:'ROI promedio al primer año de uso',      delta:'vs inversión en hardware',  positive:true  },
    { value:'97%',  label:'Uptime del sistema de monitoreo',        delta:'↑ disponibilidad 24/7',    positive:true  },
  ];

  retention = [
    { month:'M1', pct:100 },
    { month:'M2', pct:94  },
    { month:'M3', pct:91  },
    { month:'M4', pct:88  },
    { month:'M5', pct:87  },
    { month:'M6', pct:85  },
  ];

  segments = [
    { name:'Invernaderos',  pct:48, color:'#0C447C' },
    { name:'Campo abierto', pct:27, color:'#378ADD' },
    { name:'Hidroponía',    pct:15, color:'#85B7EB' },
    { name:'Acuicultura',   pct:10, color:'#B5D4F4' },
  ];

  market = [
    { name:'TAM total',      value:'$4.1B', note:'Mercado total disponible'  },
    { name:'SAM alcanzable', value:'$620M', note:'Riego tecnificado activo'  },
    { name:'SOM objetivo',   value:'$38M',  note:'Meta a 3 años (6%)'        },
  ];

  timeline = [
    { date:'Oct 2024', title:'MVP lanzado',        desc:'Primer piloto con 3 invernaderos',    color:'#0C447C', last:false },
    { date:'Dic 2024', title:'50 usuarios activos', desc:'Sin publicidad pagada',              color:'#185FA5', last:false },
    { date:'Feb 2025', title:'IA integrada',        desc:'Alertas predictivas en producción',  color:'#378ADD', last:false },
    { date:'Mar 2025', title:'148 usuarios',         desc:'Crecimiento 100% orgánico',         color:'#22c55e', last:true  },
  ];

  insights = [
    { bg:'#E6F1FB', ic:'#0C447C', title:'Visibilidad que antes no tenían',  desc:'89% dice que NexAquA les dio control que no podían lograr con métodos manuales.'     },
    { bg:'#EAF3DE', ic:'#27500A', title:'Alertas que previenen pérdidas',   desc:'El 73% evitó un problema grave gracias a una alerta IA en sus primeros 90 días.'     },
    { bg:'#FAEEDA', ic:'#633806', title:'Decisiones más rápidas',           desc:'Reducción de 4.8h a 22 min en tiempo de respuesta ante anomalías de riego.'           },
  ];

  retentionColor(pct: number): string {
    if (pct >= 95) return '#0C447C';
    if (pct >= 90) return '#185FA5';
    return '#378ADD';
  }

  ngAfterViewInit() { setTimeout(() => { this.buildGrowth(); this.buildAI(); }, 100); }

  buildGrowth() {
    const canvas = document.getElementById('growthChart') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.growthChart) this.growthChart.destroy();
    this.growthChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Ago','Sep','Oct','Nov','Dic','Ene','Feb','Mar'],
        datasets: [{ label:'Usuarios activos', data:[12,21,34,52,74,103,128,148], borderColor:'#185FA5', backgroundColor:'#E6F1FB', borderWidth:2.5, pointRadius:5, pointBackgroundColor:'#fff', pointBorderColor:'#185FA5', pointBorderWidth:2, fill:true, tension:0.42 }]
      },
      options: {
        responsive:true, maintainAspectRatio:false, animation:{duration:700},
        plugins:{ legend:{display:false}, tooltip:{backgroundColor:'#0f172a',titleColor:'#94a3b8',bodyColor:'#f1f5f9',padding:10,cornerRadius:8} },
        scales:{ x:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8',font:{size:11}}}, y:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8',font:{size:11}},min:0} }
      }
    });
  }

  buildAI() {
    const canvas = document.getElementById('aiChart') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.aiChart) this.aiChart.destroy();
    this.aiChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Ajuste de riego','Alerta de fuga','Calibración pH','Ahorro energía','Revisión sensor'],
        datasets: [{ label:'Acciones', data:[68,54,41,37,29], backgroundColor:['#0C447C','#185FA5','#378ADD','#85B7EB','#B5D4F4'], borderRadius:5, borderSkipped:false }]
      },
      options: {
        indexAxis: 'y' as const, responsive:true, maintainAspectRatio:false, animation:{duration:700},
        plugins:{ legend:{display:false}, tooltip:{backgroundColor:'#0f172a',titleColor:'#94a3b8',bodyColor:'#f1f5f9',padding:10,cornerRadius:8} },
        scales:{ x:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8',font:{size:11}}}, y:{grid:{display:false},ticks:{color:'#64748b',font:{size:11}}} }
      }
    });
  }

  ngOnDestroy() {
    if (this.growthChart) this.growthChart.destroy();
    if (this.aiChart) this.aiChart.destroy();
  }
}

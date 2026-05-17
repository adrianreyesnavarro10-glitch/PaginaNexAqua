import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sistema',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sistema.component.html',
  styleUrls: ['./sistema.component.scss']
})
export class SistemaComponent {

  nodes = [
    {
      id: 'N-01', name: 'Invernadero Principal', status: 'online', battery: 97,
      signal: 4, lastSeen: 'Hace 12 s',
      sensors: [
        { name:'Caudalímetro',    value:'1,200', unit:'L/h', ok:true  },
        { name:'Sensor pH',       value:'6.8',   unit:'pH',  ok:true  },
        { name:'Sensor TDS',      value:'480',   unit:'ppm', ok:false },
        { name:'Termómetro',      value:'23.2',  unit:'°C',  ok:false },
      ]
    },
    {
      id: 'N-02', name: 'Sector B – Campo',  status: 'online',  battery: 74,
      signal: 3, lastSeen: 'Hace 28 s',
      sensors: [
        { name:'Caudalímetro',    value:'430',   unit:'L/h', ok:true  },
        { name:'Sensor pH',       value:'6.9',   unit:'pH',  ok:true  },
        { name:'Sensor TDS',      value:'390',   unit:'ppm', ok:true  },
        { name:'Termómetro',      value:'21.4',  unit:'°C',  ok:true  },
      ]
    },
    {
      id: 'N-03', name: 'Reserva Norte',    status: 'offline', battery: 12,
      signal: 0, lastSeen: 'Hace 2 h',
      sensors: [
        { name:'Sensor nivel',    value:'--',    unit:'%',   ok:false },
        { name:'Termómetro',      value:'--',    unit:'°C',  ok:false },
      ]
    },
    {
      id: 'N-04', name: 'Cisterna Central', status: 'online', battery: 88,
      signal: 4, lastSeen: 'Hace 5 s',
      sensors: [
        { name:'Sensor nivel',    value:'62',    unit:'%',   ok:true  },
        { name:'Caudalímetro',    value:'820',   unit:'L/h', ok:true  },
      ]
    },
  ];

  // Parámetros de umbral editables
  thresholds = [
    { param:'Caudal mínimo',       value:800,  unit:'L/h',  min:100,  max:2000, step:50  },
    { param:'pH mínimo',           value:6.5,  unit:'pH',   min:4,    max:7,    step:0.1 },
    { param:'pH máximo',           value:7.5,  unit:'pH',   min:7,    max:10,   step:0.1 },
    { param:'TDS máximo',          value:500,  unit:'ppm',  min:100,  max:1000, step:10  },
    { param:'Temperatura máxima',  value:25,   unit:'°C',   min:15,   max:40,   step:0.5 },
    { param:'Nivel cisterna mín.', value:20,   unit:'%',    min:5,    max:50,   step:5   },
  ];

  saved = false;

  saveThresholds() {
    this.saved = true;
    setTimeout(() => this.saved = false, 2500);
  }

  signalBars(n: number): number[] { return Array(4).fill(0).map((_,i) => i); }
  batteryColor(b: number): string { return b > 50 ? '#22c55e' : b > 20 ? '#f59e0b' : '#ef4444'; }
}

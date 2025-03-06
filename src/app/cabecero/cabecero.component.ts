import { Component } from '@angular/core';
import { IngresosService } from '../ingresos.service';
import { EgresosService } from '../egresos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cabecero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cabecero.component.html',
  styleUrl: './cabecero.component.css'
})
export class CabeceroComponent {
  totalIngresos:number = 0;
  totalEgresos:number = 0;
  porcentajeEgresos:number = 0;

  constructor(private ingresosService:IngresosService, private egresosService:EgresosService){
    this.ingresosService.totalIngresosEmitter.subscribe(
      (totIngresos) => this.asignarIngresos(totIngresos)

    );

    this.egresosService.totalEgresosEmitter.subscribe(
      (totalEgresos) => this.asignarEgresos(totalEgresos)
    );
  }

  ngOnInit(){
    this.totalIngresos = this.ingresosService.dameTotalIngresos();
    this.totalEgresos = this.egresosService.dameTotalEgresos();
    this.asignarPorcentajeEgresos();
  }

  asignarIngresos(totIngresos:number){
    this.totalIngresos = totIngresos;

    this.asignarPorcentajeEgresos();
  }

  asignarEgresos(totalEgresos:number){
    this.totalEgresos = totalEgresos;

    this.asignarPorcentajeEgresos();

  }  

  asignarPorcentajeEgresos(){
    this.porcentajeEgresos = ((this.totalEgresos) / this.totalIngresos);
  }

}

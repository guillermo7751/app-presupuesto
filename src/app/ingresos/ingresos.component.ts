import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Formulario } from '../formulario.model';
import { IngresosService } from '../ingresos.service';
import { EgresosService } from '../egresos.service';

@Component({
  selector: 'app-ingresos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ingresos.component.html',
  styleUrl: './ingresos.component.css'
})
export class IngresosComponent {
  
  constructor(private ingresosService:IngresosService, private egresosService:EgresosService){

  }

  ingresos!:Formulario[];

  ngOnInit(){
    this.ingresos = this.ingresosService.dameIngresos();
  }

  removerElemento(idx:number){
    this.ingresosService.removerElemento(idx);
    this.egresosService.dameEgresos();
  }
}

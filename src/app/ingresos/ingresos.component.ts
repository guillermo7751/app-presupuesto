import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Formulario } from '../formulario.model';
import { IngresosService } from '../ingresos.service';

@Component({
  selector: 'app-ingresos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ingresos.component.html',
  styleUrl: './ingresos.component.css'
})
export class IngresosComponent {
  
  constructor(private ingresosService:IngresosService){

  }

  ingresos!:Formulario[];

  ngOnInit(){
    this.ingresos = this.ingresosService.dameIngresos();
  }

  removerElemento(idx:number){
    this.ingresosService.removerElemento(idx);
  }
}

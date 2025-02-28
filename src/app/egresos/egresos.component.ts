import { Component } from '@angular/core';
import { Formulario } from '../formulario.model';
import { EgresosService } from '../egresos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-egresos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './egresos.component.html',
  styleUrl: './egresos.component.css'
})
export class EgresosComponent {
  constructor(private egresosService:EgresosService){

  }

  egresos!:Formulario[];

  ngOnInit(){
    this.egresos = this.egresosService.dameEgresos();
  }

  removerElemento(idx:number){
    this.egresosService.removerElemento(idx);
  }
}

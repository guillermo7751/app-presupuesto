import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Formulario } from '../formulario.model';
import { EgresosService } from '../egresos.service';
import { IngresosService } from '../ingresos.service';


@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css',
})
export class FormularioComponent {
  colorSelector = 'bg-success';
  descripcion = '';
  valor = 0;
  operacionElegida:String = 'ingresoOperacion';

  // @Output() enviarFormularioIngresos = new EventEmitter<Formulario>();
  // @Output() enviarFormularioEgresos = new EventEmitter<Formulario>();

  constructor(private ingresosService:IngresosService, private egresosService:EgresosService){

  }

  enviarValores():void{
    
    if(this.descripcion !== '' && this.valor > 0){
    
      if (this.operacionElegida == 'ingresoOperacion') {
        this.ingresosService.agregaIngreso(new Formulario(this.descripcion,this.valor,null));
      }
      else
      {
        this.egresosService.agregaEgreso(new Formulario(this.descripcion,this.valor,null));
      }
  
      this.egresosService.dameEgresos();
      this.descripcion = '';
      this.valor = 0;

    }
    else{
      console.log("Existen valores inválidos en el formulario");
    }
  }

  cambiarColor(operacion:String) {
    
    this.operacionElegida = operacion;

    if (operacion == 'ingresoOperacion') {
      this.colorSelector = 'bg-success';

    } else {
      this.colorSelector = 'bg-danger';
    }
  }
}

import { Injectable, EventEmitter } from '@angular/core';
import { Formulario } from './formulario.model';

@Injectable({
  providedIn: 'root'
})
export class IngresosService {

  totalIngresosEmitter = new EventEmitter<number>();

  private ingresos:Formulario[] = [new Formulario('Salario',4000,null),
    new Formulario('Venta Coche', 500,null)
  ];

  public dameIngresos(){
    return this.ingresos;
  }

  public agregaIngreso(ingreso:Formulario){
    this.ingresos.push(ingreso);
    this.totalIngresosEmitter.emit(this.dameTotalIngresos());
  }

  public removerElemento(idx:number)
  {
    this.ingresos.splice(idx,1)
    this.totalIngresosEmitter.emit(this.dameTotalIngresos());
  }

  public dameTotalIngresos():number{
    
    let total:number = 0;
    
    this.ingresos.forEach(ingreso => {
      total+=ingreso.valor;
    });

    return total;
  }
}

import { EventEmitter, Injectable } from '@angular/core';
import { Formulario } from './formulario.model';
import { IngresosService } from './ingresos.service';

@Injectable({
  providedIn: 'root'
})
export class EgresosService {

  constructor(private ingresosService:IngresosService){

  }
  
  totalIngresos:number = 0;
  totalEgresosEmitter = new EventEmitter<number>();
  
  private egresos:Formulario[] = [new Formulario('Renta Depto.',900,null),
      new Formulario('Ropa', 200,null)
    ];
  
  public dameEgresos(){
    this.totalIngresos = this.ingresosService.dameTotalIngresos();
    
    this.egresos.forEach(egreso => {
      egreso.percent = (egreso.valor / this.totalIngresos)
    });

    return this.egresos;
  }

  public agregaEgreso(egreso:Formulario){
    this.egresos.push(egreso);
    this.totalEgresosEmitter.emit(this.dameTotalEgresos());
  }

  public removerElemento(idx:number)
  {
    this.egresos.splice(idx,1)
    this.totalEgresosEmitter.emit(this.dameTotalEgresos());
  }

  public dameTotalEgresos():number{
    
    let total:number = 0;
    
    this.egresos.forEach(egreso => {
      total+=egreso.valor;
    });

    return total;
  }
}

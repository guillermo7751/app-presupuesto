import { EventEmitter, Injectable } from '@angular/core';
import { Formulario } from './formulario.model';

@Injectable({
  providedIn: 'root'
})
export class EgresosService {

  totalEgresosEmitter = new EventEmitter<number>();
  
  private egresos:Formulario[] = [new Formulario('Renta Depto.',900),
      new Formulario('Ropa', 200)
    ];
  
  public dameEgresos(){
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

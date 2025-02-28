import { Injectable } from '@angular/core';
import { Formulario } from './formulario.model';

@Injectable({
  providedIn: 'root'
})
export class EgresosService {

  private egresos:Formulario[] = [new Formulario('Renta Depto.',900),
      new Formulario('Ropa', 200)
    ];
  
  public dameEgresos(){
    return this.egresos;
  }

  public agregaEgreso(egreso:Formulario){
    this.egresos.push(egreso);
  }

  public removerElemento(idx:number)
  {
    this.egresos.splice(idx,1)
  }
}

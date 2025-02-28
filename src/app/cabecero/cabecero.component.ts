import { Component } from '@angular/core';
import { IngresosService } from '../ingresos.service';

@Component({
  selector: 'app-cabecero',
  standalone: true,
  imports: [],
  templateUrl: './cabecero.component.html',
  styleUrl: './cabecero.component.css'
})
export class CabeceroComponent {
  totalIngresos:number = 0;

  constructor(private ingresosService:IngresosService){
    this.ingresosService.totalIngresosEmitter.subscribe(
      (totIngresos) => (this.totalIngresos = totIngresos)
    );
  }

  ngOnInit(){
    this.totalIngresos = this.ingresosService.dameTotalIngresos();
  }

}

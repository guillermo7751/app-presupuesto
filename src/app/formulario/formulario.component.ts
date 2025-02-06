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

  @Output() enviarFormulario = new EventEmitter<Formulario>();


  enviarValores(event: Event):void{
    
  }

  cambiarColor(event: Event) {
    if ((event.target as HTMLInputElement).value == 'ingresoOperacion') {
      this.colorSelector = 'bg-success';
    } else {
      this.colorSelector = 'bg-danger';
    }
  }
}

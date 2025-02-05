import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  cambiarColor(event: Event) {
    if ((event.target as HTMLInputElement).value == 'ingresoOperacion') {
      this.colorSelector = 'bg-success';
    } else {
      this.colorSelector = 'bg-danger';
    }
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css',
})
export class FormularioComponent {
  colorSelector = 'bg-success';

  cambiarColor(event: Event) {
    if ((event.target as HTMLInputElement).value == 'ingresoOperacion') {
      this.colorSelector = 'bg-success';
    } else {
      this.colorSelector = 'bg-danger';
    }
  }
}

import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,     // esto sirve para 
  imports: [
    FormsModule, MatToolbarModule, MatCardModule, MatFormFieldModule, 
    MatInputModule, MatSelectModule, MatButtonModule, MatCheckboxModule, MatIconModule    
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
//export class App {
//  protected readonly title = signal('gestor-actividades');
//}

export class App {
  // Signal para la lista de actividades [cite: 57]
  listaActividades = signal<Actividad[]>([]);

  // Signal para el filtro actual [cite: 59]
  filtroActual = signal<'todas' | 'pendientes' | 'completadas'>('todas');

  // Cálculos automáticos con computed() [cite: 27, 58]
  total = computed(() => this.listaActividades().length);
  pendientes = computed(() => this.listaActividades().filter(a => !a.completada).length);
  completadas = computed(() => this.listaActividades().filter(a => a.completada).length);

  // Lista filtrada que se mostrará en la UI [cite: 30]
  listaFiltrada = computed(() => {
    const filtro = this.filtroActual();
    const lista = this.listaActividades();
    if (filtro === 'pendientes') return lista.filter(a => !a.completada);
    if (filtro === 'completadas') return lista.filter(a => a.completada);
    return lista;
  });

  // Objeto temporal para el formulario (usado con ngModel) [cite: 40, 56]
  nuevaActividad: Actividad = this.resetForm();

  private resetForm(): Actividad {
    return { nombre: '', materia: '', fechaEntrega: '', prioridad: 'Media', completada: false };
  }

  // Función para agregar actividad [cite: 18, 20]
  agregarActividad() {
    if (this.nuevaActividad.nombre && this.nuevaActividad.materia && this.nuevaActividad.fechaEntrega) {
      this.listaActividades.update(lista => [this.nuevaActividad, ...lista]);
      this.nuevaActividad = this.resetForm(); // Limpiar formulario [cite: 19]
    }
  }

  // Función para eliminar [cite: 32]
  eliminar(index: number) {
    this.listaActividades.update(lista => lista.filter((_, i) => i !== index));
  }
}
 export interface Actividad { 
  nombre: String; 
  materia: String; 
  fechaEntrega: String; 
  prioridad: 'Baja'|'Media'|'Alta';
  completada: boolean; 
  
}

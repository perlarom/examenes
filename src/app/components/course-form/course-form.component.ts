import { Component, input, output, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { Course } from '../../interfaces/course';

@Component({
  selector: 'course-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-form.component.html',
  styleUrl: './course-form.component.css'
})
export class CourseFormComponent {
  // --- Entradas y salidas ---
  editId = input<string | null>(null);
  onSave = output<void>();
  onCancel = output<void>();

  // --- Datos del formulario ---
  levels: Array<Course['level']> = ['Básico', 'Intermedio', 'Avanzado'];

  form = signal<Omit<Course, 'id'>>({
    name: '',
    duration: 1,
    level: 'Básico',
    cuatrimestre: 1,
  });

  constructor(private service: CourseService) {
    // 👇 Efecto: cuando cambia el ID de edición, cargamos los datos del curso correspondiente
    effect(() => {
      const id = this.editId();
      if (id) {
        const course = this.service.getById(id);
        if (course) {
          this.form.set({
            name: course.name,
            duration: course.duration,
            level: course.level,
            cuatrimestre: course.cuatrimestre,
          });
        }
      } else {
        // Si se limpia el ID (por ejemplo, después de guardar o cancelar), resetea el formulario
        this.reset();
      }
    });
  }

  // --- Saber si estamos editando o creando ---
  isEdit = computed(() => this.editId() !== null);

  // --- Actualizar campos individuales ---
  update<K extends keyof Course>(key: K, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.form.update(f => ({
      ...f,
      [key]: key === 'duration' || key === 'cuatrimestre' ? Number(value) : value,
    }));
  }

  // --- Guardar curso ---
  save(event: Event) {
    event.preventDefault();
    const data = this.form();

    if (this.isEdit()) {
      this.service.update(this.editId()!, data);
    } else {
      this.service.add(data);
    }

    this.reset();
    this.onSave.emit();
  }

  // --- Reiniciar formulario ---
  reset() {
    this.form.set({
      name: '',
      duration: 1,
      level: 'Básico',
      cuatrimestre: 1,
    });
  }
}

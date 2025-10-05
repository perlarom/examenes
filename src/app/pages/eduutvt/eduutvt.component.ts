import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { CourseListComponent } from '../../components/course-list/course-list.component';
import { CourseFormComponent } from '../../components/course-form/course-form.component';

@Component({
  selector: 'app-eduutvt',
  standalone: true,
  imports: [CommonModule, CourseListComponent, CourseFormComponent],
  templateUrl: './eduutvt.component.html',
  styleUrl: './eduutvt.component.css',
})
export class EduutvtComponent { 
    editingId = signal<string | null>(null);

  constructor(public service: CourseService) {}

  startEdit(id: string) {
    this.editingId.set(id);
  }

  clearEdit() {
    this.editingId.set(null);
  }

  remove(id: string) {
    if (confirm('¿Eliminar este curso?')) {
      this.service.delete(id);
      if (this.editingId() === id) this.clearEdit();
    }
  }
}


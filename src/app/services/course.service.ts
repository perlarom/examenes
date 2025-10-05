import { Injectable, signal, computed, effect } from '@angular/core';
import { Course } from '../interfaces/course';

const LS_KEY = 'edu-utvt:courses';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private _courses = signal<Course[]>(this.load());
  courses = this._courses.asReadonly();

  totalCourses = computed(() => this._courses().length);

  constructor() {
    effect(() => {
      localStorage.setItem(LS_KEY, JSON.stringify(this._courses()));
    });
  }

  private load(): Course[] {
    const data = localStorage.getItem(LS_KEY);
    return data
      ? JSON.parse(data)
      : [
          { id: this.id(), name: 'Angular Básico', duration: 20, level: 'Básico', cuatrimestre: 1 },
          { id: this.id(), name: 'TypeScript Intermedio', duration: 25, level: 'Intermedio', cuatrimestre: 2 },
        ];
  }

  private id() {
    return Math.random().toString(36).substring(2, 9);
  }

  add(course: Omit<Course, 'id'>) {
    const newCourse = { ...course, id: this.id() };
    this._courses.update(c => [...c, newCourse]);
  }

  update(id: string, data: Partial<Course>) {
    this._courses.update(c => c.map(x => (x.id === id ? { ...x, ...data } : x)));
  }

  delete(id: string) {
    this._courses.update(c => c.filter(x => x.id !== id));
  }

  getById(id: string) {
    return this._courses().find(course => course.id === id);
  }

  find(id: string) {
    return this._courses().find(x => x.id === id);
  }
}

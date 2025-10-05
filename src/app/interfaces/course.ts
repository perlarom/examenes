export interface Course {
  id: string;
  name: string;
  duration: number;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  cuatrimestre: number;
}

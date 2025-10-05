import { Routes } from '@angular/router';
import { EduutvtComponent } from './pages/eduutvt/eduutvt.component';

export const routes: Routes = [
  { path: '', component: EduutvtComponent },
  { path: '**', redirectTo: '' } 
];

import { Routes } from '@angular/router';
import { LibrosComponent } from './libros/libros'; // <-- 1. IMPORTAR

export const routes: Routes = [
  // Puedes tener una ruta 'home' si quieres
  // { path: '', component: HomeComponent }, 
  
  // 2. AÑADIR LA RUTA
  { path: 'libros', component: LibrosComponent },

  // Redirección por defecto (opcional)
  { path: '', redirectTo: '/libros', pathMatch: 'full' }
];
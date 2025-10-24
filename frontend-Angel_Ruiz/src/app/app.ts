import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api';

// ¡¡IMPORTA TU NUEVO COMPONENTE!!
import { LibrosComponent } from './libros/libros'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // ¡¡AÑADE LibrosComponent A LOS IMPORTS!!
  imports: [CommonModule, LibrosComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  
  private apiService = inject(ApiService);
  title = 'frontend-Angel_Ruiz';
  mensajeDelBackend = 'Haz clic en el botón para cargar...';

  ngOnInit() {
    this.llamarAlBackend(); // Llama al endpoint del nombre al iniciar
  }
  
  // --- Lógica para el botón de Nombre (Esta se queda) ---
  llamarAlBackend() {
    this.mensajeDelBackend = 'Cargando...';
    this.apiService.getNombreCompleto().subscribe({
      next: (data) => { this.mensajeDelBackend = data; },
      error: (err) => {
        console.error('Error al conectar con el backend:', err);
        this.mensajeDelBackend = `Error: ${err.message}`;
      }
    });
  }

  // --- BORRAMOS TODA LA LÓGICA DEL CRUD DE AQUÍ ---
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private backendUrl = 'http://localhost:8000/api';
  private http = inject(HttpClient);

  // --- Función para el botón de Nombre ---
  getNombreCompleto(): Observable<string> {
    return this.http.get(`${this.backendUrl}/ruiz`, { responseType: 'text' });
  }

  // --- CRUD: OBTENER LIBROS (Read) ---
  getLibros(): Observable<any[]> {
    // Llama a GET /api/libros
    return this.http.get<any[]>(`${this.backendUrl}/libros`);
  }

  // --- CRUD: CREAR LIBRO (Create) ---
  crearLibro(libro: any): Observable<any> {
    // Llama a POST /api/libros
    return this.http.post<any>(`${this.backendUrl}/libros`, libro);
  }

  // --- CRUD: BORRAR LIBRO (Delete) ---
  borrarLibro(id: number): Observable<any> {
    // Llama a DELETE /api/libros/{id}
    return this.http.delete(`${this.backendUrl}/libros/${id}`);
  }
}
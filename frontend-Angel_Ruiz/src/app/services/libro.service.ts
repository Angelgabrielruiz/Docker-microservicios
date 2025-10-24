import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../libro'; // Importamos la interfaz

@Injectable({
  providedIn: 'root'
})
export class LibroService {

  private http = inject(HttpClient);

  // ¡¡ARREGLO AQUÍ!!
  // Definimos la URL base de la API (con el puerto 8000)
  private baseUrl = 'http://localhost:8000/api/libros';


  constructor() { }

  // READ (Todos)
  getLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.baseUrl);
  }

  // READ (Uno)
  getLibro(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.baseUrl}/${id}`);
  }

  // CREATE
  createLibro(libro: Libro): Observable<Libro> {
    return this.http.post<Libro>(this.baseUrl, libro);
  }

  // UPDATE
  updateLibro(id: number, libro: Libro): Observable<Libro> {
    return this.http.put<Libro>(`${this.baseUrl}/${id}`, libro);
  }

  // DELETE
  deleteLibro(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }
}
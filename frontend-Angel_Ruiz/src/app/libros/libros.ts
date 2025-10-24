import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para @if, @for
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // <-- Importante
import { LibroService } from '../services/libro.service';
import { Libro } from '../libro';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule // <-- Añadir para los formularios
  ], 
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class LibrosComponent implements OnInit {

  // Inyección de servicios
  private libroService = inject(LibroService);
  private fb = inject(FormBuilder);

  // Signals para manejar el estado
  public libros = signal<Libro[]>([]); // Signal para la lista de libros
  public libroForm: FormGroup; // Formulario reactivo
  public libroSeleccionadoId = signal<number | null>(null); // Para saber si estamos editando

  constructor() {
    // Inicializamos el formulario
    this.libroForm = this.fb.group({
      titulo: ['', Validators.required],
      autor: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarLibros(); // Cargamos los libros al iniciar
  }

  cargarLibros(): void {
    this.libroService.getLibros().subscribe(data => {
      this.libros.set(data); // Actualizamos el signal con la lista
    });
  }

  guardarLibro(): void {
    if (this.libroForm.invalid) return; // Validación

    const libroData: Libro = this.libroForm.value;

    if (this.libroSeleccionadoId()) {
      // --- ACTUALIZAR (UPDATE) ---
      const id = this.libroSeleccionadoId()!;
      this.libroService.updateLibro(id, libroData).subscribe(() => {
        this.resetFormulario();
        this.cargarLibros(); // Recargamos la lista
      });
    } else {
      // --- CREAR (CREATE) ---
      this.libroService.createLibro(libroData).subscribe(() => {
        this.resetFormulario();
        this.cargarLibros(); // Recargamos la lista
      });
    }
  }

  seleccionarLibro(libro: Libro): void {
    // Llenamos el formulario con los datos del libro para editar
    this.libroSeleccionadoId.set(libro.id!);
    this.libroForm.patchValue({
      titulo: libro.titulo,
      autor: libro.autor
    });
  }

  eliminarLibro(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este libro?')) {
      this.libroService.deleteLibro(id).subscribe(() => {
        this.cargarLibros(); // Recargamos la lista
        this.resetFormulario(); // Limpiamos por si estaba seleccionado
      });
    }
  }

  resetFormulario(): void {
    this.libroForm.reset(); // Limpia el formulario
    this.libroSeleccionadoId.set(null); // Deja de "seleccionar"
  }
}
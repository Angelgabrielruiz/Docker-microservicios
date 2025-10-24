package com.angelruiz.backend_api.controller;

import com.angelruiz.backend_api.model.Libro;
import com.angelruiz.backend_api.service.LibroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// ¡¡IMPORTANTE!! Añade la importación de CrossOrigin
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/libros") // Ruta base: /api/libros (definido en application.properties)
@CrossOrigin(origins = "http://localhost:3000") // ¡¡IMPORTANTE!! Permite peticiones
public class LibroController {

    @Autowired
    private LibroService libroService;

    // --- CRUD DE LIBROS ---

    // CREATE
    // Ruta final: POST /api/libros
    @PostMapping
    public Libro createLibro(@RequestBody Libro libro) {
        return libroService.createLibro(libro);
    }

    // READ (Todos)
    // Ruta final: GET /api/libros
    @GetMapping
    public List<Libro> getAllLibros() {
        return libroService.getAllLibros();
    }

    // READ (Uno por ID)
    // Ruta final: GET /api/libros/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Libro> getLibroById(@PathVariable Long id) {
        Libro libro = libroService.getLibroById(id)
                .orElseThrow(() -> new RuntimeException("No se encontró el libro con id: " + id));
        return ResponseEntity.ok(libro);
    }

    // UPDATE
    // Ruta final: PUT /api/libros/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Libro> updateLibro(@PathVariable Long id, @RequestBody Libro libroDetalles) {
        Libro libroActualizado = libroService.updateLibro(id, libroDetalles);
        return ResponseEntity.ok(libroActualizado);
    }

    // DELETE
    // Ruta final: DELETE /api/libros/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteLibro(@PathVariable Long id) {
        libroService.deleteLibro(id);
        Map<String, Boolean> response = new HashMap<>();
        response.put("eliminado", Boolean.TRUE);
        return ResponseEntity.ok(response);
    }
}
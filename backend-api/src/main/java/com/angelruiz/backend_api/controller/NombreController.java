package com.angelruiz.backend_api.controller;

// ¡¡IMPORTANTE!! Añade la importación de CrossOrigin
import org.springframework.web.bind.annotation.CrossOrigin;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/") // Ruta base: /api (definido en application.properties)
@CrossOrigin(origins = "http://localhost:3000") // ¡¡IMPORTANTE!! Permite peticiones
public class NombreController {

    /**
     * Requisito: Un endpoint con tu apellido que retorne tu nombre completo.
     * La URL final será: /api/ruiz
     */
    @GetMapping("/ruiz")
    public ResponseEntity<String> getNombreCompleto() {
        // Retorna tu nombre completo
        return ResponseEntity.ok("Angel Gabriel Ruiz Arreola");
    }
}
package com.angelruiz.backend_api.repository;

import com.angelruiz.backend_api.model.Libro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LibroRepository extends JpaRepository<Libro, Long> {
    // Con esto ya tenemos findAll(), findById(), save(), deleteById()...
}
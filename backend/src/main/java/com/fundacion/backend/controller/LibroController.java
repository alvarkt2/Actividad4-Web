package com.fundacion.backend.controller;

import com.fundacion.backend.entity.Libro;
import com.fundacion.backend.repository.LibroRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/libros")

@CrossOrigin(origins = "http://localhost:3000")

public class LibroController {

    private final LibroRepository repository;

    public LibroController(LibroRepository repository) {
        this.repository = repository;
    }

    /* =========================
       GET - OBTENER LIBROS
    ========================= */

    @GetMapping
    public List<Libro> obtenerLibros() {

        return repository.findAll();
    }

    /* =========================
       POST - AGREGAR LIBRO
    ========================= */

    @PostMapping
    public Libro guardarLibro(
            @RequestBody Libro libro
    ) {

        return repository.save(libro);
    }

    /* =========================
       PUT - ACTUALIZAR LIBRO
    ========================= */

    @PutMapping("/{id}")
    public Libro actualizarLibro(

            @PathVariable Long id,

            @RequestBody Libro libroActualizado
    ) {

        Libro libro = repository.findById(id)
                .orElseThrow();

        libro.setNombre(
                libroActualizado.getNombre()
        );

        libro.setDescripcion(
                libroActualizado.getDescripcion()
        );

        return repository.save(libro);
    }

    /* =========================
       DELETE - ELIMINAR LIBRO
    ========================= */

    @DeleteMapping("/{id}")
    public void eliminarLibro(
            @PathVariable Long id
    ) {

        repository.deleteById(id);

    }
}
package com.fundacion.backend.repository;

import com.fundacion.backend.entity.Libro;

import org.springframework.data.jpa.repository.JpaRepository;

public interface LibroRepository extends JpaRepository<Libro, Long> {

}
package com.TallerDocker.UserApp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.TallerDocker.UserApp.model.Persona;

public interface PersonaRepository extends JpaRepository<Persona, Long> {

    boolean existsByCedula(String cedula);
    Optional<Persona> findByCedula(String cedula);

}

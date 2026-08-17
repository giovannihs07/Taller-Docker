package com.TallerDocker.UserApp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.TallerDocker.UserApp.model.User;

public interface UserRepository extends JpaRepository <User, Long>{

    List<User> findAll();
    Optional<User> findByEmail(String email);
    Optional<User> findByUserName(String userName);
    boolean existsByEmail(String email);
    boolean existsByUserName(String userName);
    Optional<User> findByPersonaId(Long personaId);
    List<User> findByActive(boolean active);

}

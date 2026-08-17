package com.TallerDocker.UserApp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.TallerDocker.UserApp.model.Role;
import com.TallerDocker.UserApp.model.RoleName;

public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(RoleName name);
}

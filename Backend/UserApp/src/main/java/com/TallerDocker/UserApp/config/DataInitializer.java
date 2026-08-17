package com.TallerDocker.UserApp.config;

import java.util.Set;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;

import com.TallerDocker.UserApp.model.Persona;
import com.TallerDocker.UserApp.model.User;
import com.TallerDocker.UserApp.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import com.TallerDocker.UserApp.repository.RoleRepository;
import com.TallerDocker.UserApp.model.Role;
import com.TallerDocker.UserApp.model.RoleName;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner{

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminUser = "Admin";
    private final String adminPassword = "Pass_987";
    private final String adminEmail = "admin@example.com";

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        crearRolesSiNoExisten();
        crearAdminSiNoExiste();
    }

    private void crearRolesSiNoExisten() {
        for (RoleName roleName : RoleName.values()) {
            roleRepository.findByName(roleName)
                .orElseGet(() -> roleRepository.save(new Role(null, roleName)));
        }
    }

    private void crearAdminSiNoExiste() {
        if (userRepository.existsByEmail(adminEmail) || userRepository.existsByUserName(adminUser))
            return;

        Persona persona = new Persona();
        persona.setNombre("Admin");
        persona.setApellido("Admin");
        persona.setCedula("0000");
        persona.setTelefono("0000");

        Role rolAdmin = roleRepository
            .findByName(RoleName.ROLE_ADMIN).orElseThrow();

        User Admin = new User();
        Admin.setEmail(adminEmail);
        Admin.setUserName(adminUser);
        Admin.setPassword(passwordEncoder.encode(adminPassword));
        Admin.setActive(true);
        
        Admin.setPersona(persona);
        Admin.setRoles(Set.of(rolAdmin));
        
        userRepository.save(Admin);
    }

}

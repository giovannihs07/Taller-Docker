package com.TallerDocker.UserApp.service;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import org.springframework.security.crypto.password.PasswordEncoder;

import com.TallerDocker.UserApp.dto.request.RegisterUserRequest;
import com.TallerDocker.UserApp.dto.response.UserRegisterResponse;
import com.TallerDocker.UserApp.exception.UserNotFoundException;
import com.TallerDocker.UserApp.mapper.UserMapper;
import com.TallerDocker.UserApp.model.Persona;
import com.TallerDocker.UserApp.model.Role;
import com.TallerDocker.UserApp.model.RoleName;
import com.TallerDocker.UserApp.model.User;
import com.TallerDocker.UserApp.repository.PersonaRepository;
import com.TallerDocker.UserApp.repository.RoleRepository;
import com.TallerDocker.UserApp.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    private final PersonaRepository personaRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper mapper;

    @Override
    @Transactional
    public UserRegisterResponse registrar(RegisterUserRequest dto){

        if(personaRepository.existsByCedula(dto.getCedula()))
            throw new UserNotFoundException("Ya existe una persona con cédula: " + dto.getCedula());
        
        if(userRepository.existsByEmail(dto.getEmail()))
            throw new UserNotFoundException("Ya existe una persona con email: " + dto.getEmail());

        Persona persona = new Persona();

        persona.setNombre(dto.getNombre());
        persona.setApellido(dto.getApellido());
        persona.setCedula(dto.getCedula());
        persona.setTelefono(dto.getTelefono());

        User user = new User();

        // persist persona first and link to user
        Persona savedPersona = personaRepository.save(persona);

        user.setUserName(dto.getUserName());
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setActive(true);
        user.setCreatedAt(LocalDate.now());
        user.setPersona(savedPersona);

        Role userRole = roleRepository.findByName(RoleName.ROLE_USER)
                .orElseThrow(() -> new IllegalStateException(
                        "Rol ROLE_DOCENTE no encontrado"));

        
        user.setRoles(Set.of(userRole));
        userRepository.save(user);

        User guardado = userRepository.findById(user.getId()).orElseThrow();

        return mapper.toDTO(guardado);
    }

    @Override
    public UserRegisterResponse buscarPorId(Long id){

        User user = userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));

        return mapper.toDTO(user); 
    }

    @Override
    public UserRegisterResponse buscarPorEmail(String email){

        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UserNotFoundException("Usuario no encontrado con email: " + email));

        return mapper.toDTO(user);
    }

    @Override
    public List<UserRegisterResponse> listarTodos(){
        return mapper.toDTOList(userRepository.findAll());
    }

    @Override
    @Transactional
    public UserRegisterResponse actualizar(Long id){
        User user = userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));

        // método de ejemplo: marcar activo/inactivo
        user.setActive(!user.isActive());
        User saved = userRepository.save(user);
        return mapper.toDTO(saved);
    }

    @Override
    @Transactional
    public void eliminar(Long id){
        User user = userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));
        // Al usar cascade = CascadeType.ALL y orphanRemoval=true en User.persona,
        // basta con eliminar el usuario y la persona será eliminada en cascada.
        userRepository.delete(user);
    }


}

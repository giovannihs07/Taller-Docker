package com.TallerDocker.UserApp.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.TallerDocker.UserApp.dto.request.RegisterUserRequest;
import com.TallerDocker.UserApp.dto.response.UserRegisterResponse;
import com.TallerDocker.UserApp.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserRegisterResponse> register(@Valid @RequestBody RegisterUserRequest dto){
        UserRegisterResponse created = userService.registrar(dto);
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<UserRegisterResponse>> listAll(){
        return ResponseEntity.ok(userService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserRegisterResponse> getById(@PathVariable Long id){
        return ResponseEntity.ok(userService.buscarPorId(id));
    }

    @GetMapping("/by-email")
    public ResponseEntity<UserRegisterResponse> getByEmail(@RequestParam String email){
        return ResponseEntity.ok(userService.buscarPorEmail(email));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserRegisterResponse> toggleActive(@PathVariable Long id){
        return ResponseEntity.ok(userService.actualizar(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){
        userService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

}

package com.TallerDocker.UserApp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.TallerDocker.UserApp.dto.request.LoginRequest;
import com.TallerDocker.UserApp.dto.response.LoginResponse;
import com.TallerDocker.UserApp.model.User;
import com.TallerDocker.UserApp.repository.UserRepository;
import com.TallerDocker.UserApp.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final org.springframework.security.authentication.AuthenticationManager authenticationManager;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request){
        // buscar por userName
        // authenticate using AuthenticationManager
        try{
            var authToken = new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                request.getUserName(), request.getPassword());
            authenticationManager.authenticate(authToken);
        }catch(Exception ex){
            return ResponseEntity.status(401).body("Credenciales inválidas");
        }

        User user = userRepository.findByUserName(request.getUserName()).orElseThrow();
        var roles = user.getRoles().stream().map(r -> r.getName().name()).toList();
        String token = jwtUtil.generateToken(user.getUserName(), roles);

        LoginResponse resp = LoginResponse.builder()
            .id(user.getId())
            .userName(user.getUserName())
            .token(token)
            .build();

        return ResponseEntity.ok(resp);
    }

}

package com.TallerDocker.UserApp.service;

import java.util.List;

import com.TallerDocker.UserApp.dto.request.RegisterUserRequest;
import com.TallerDocker.UserApp.dto.response.UserRegisterResponse;

public interface UserService {

    UserRegisterResponse registrar(RegisterUserRequest dto);
    UserRegisterResponse buscarPorId(Long id);
    UserRegisterResponse buscarPorEmail(String email);
    List<UserRegisterResponse> listarTodos();
    UserRegisterResponse actualizar(Long id);
    void eliminar(Long id);
}

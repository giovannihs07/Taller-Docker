package com.TallerDocker.UserApp.mapper;

import java.util.List;

import org.springframework.stereotype.Component;

import com.TallerDocker.UserApp.dto.response.UserRegisterResponse;
import com.TallerDocker.UserApp.model.User;

@Component
public class UserMapper {

    public UserRegisterResponse toDTO(User user){

        UserRegisterResponse.UserRegisterResponseBuilder builder = UserRegisterResponse.builder()
            .id(user.getId())
            .userName(user.getUserName())
            .email(user.getEmail())
            .active(user.isActive())
            .created(user.getCreatedAt());

        if(user.getPersona() != null){
            builder.nombre(user.getPersona().getNombre())
                   .apellido(user.getPersona().getApellido())
                   .cedula(user.getPersona().getCedula())
                   .telefono(user.getPersona().getTelefono());
        }

        return builder.build();
    }

    public List<UserRegisterResponse> toDTOList (List <User> users){
        return users.stream().map(this::toDTO).toList();    
    }

}

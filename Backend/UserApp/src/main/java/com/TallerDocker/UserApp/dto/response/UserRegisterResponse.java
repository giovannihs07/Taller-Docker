package com.TallerDocker.UserApp.dto.response;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRegisterResponse {

    private Long id;
    private String userName;
    private String email;
    private String nombre;
    private String apellido;
    private String cedula;
    private String telefono;
    private Boolean active;
    private LocalDate created;
    
}

package com.TallerDocker.UserApp.exception;

/**
 * Excepción lanzada cuando no se encuentra un usuario
 */
public class UserNotFoundException extends RuntimeException{

    public  UserNotFoundException(Long id){
        super("Usuario no encontrado con id: " + id);
    }

    public UserNotFoundException(String message){
        super(message);
    }
}

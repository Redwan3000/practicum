package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserProfileResponse {
    private Long   id;
    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private Role   role;
}
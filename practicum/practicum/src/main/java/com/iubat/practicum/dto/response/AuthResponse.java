package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private Long   userId;
    private String username;
    private String fullName;
    private Role   role;
    private String message;
}
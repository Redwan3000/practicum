package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.Role;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class AdminUserResponse {
    private Long          id;
    private String        username;
    private String        fullName;
    private String        email;
    private String        phone;
    private Role          role;
    private Boolean       active;
    private int           accountCount;
    private BigDecimal    totalSpent;
    private LocalDateTime createdAt;
}
package com.iubat.practicum.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class SubUserRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String email;
    private String phone;
    private String relation;
    private BigDecimal spendingLimit;
    private List<Long> assignedAccountIds;

    // add these fields
    private String username;
    private String password;
}
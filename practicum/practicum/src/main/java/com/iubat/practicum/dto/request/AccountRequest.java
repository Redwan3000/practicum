package com.iubat.practicum.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class AccountRequest {

    @NotBlank(message = "Provider name is required")
    private String providerName;

    @NotBlank(message = "Payment method is required")
    private String paymentMethod;   // Bank, MFS, Cash

    @NotBlank(message = "Account type is required")
    private String accountType;     // SAVINGS, CURRENT

    @NotBlank(message = "Account number is required")
    private String accountNumber;

    private String accountHolder;
    private String nomineeName;

    @NotBlank(message = "Currency is required")
    private String currency;

    @NotNull(message = "Initial balance is required")
    @Min(value = 500)
    private BigDecimal initialBalance;
}
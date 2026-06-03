package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.AccountStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class AccountResponse {
    private Long          id;
    private Long          userId;
    private String        providerName;
    private String        paymentMethod;
    private String        accountType;
    private String        accountNumber;
    private String        accountHolder;
    private String        nomineeName;
    private String        currency;
    private BigDecimal    currentBalance;
    private AccountStatus status;
    private LocalDateTime createdAt;
}
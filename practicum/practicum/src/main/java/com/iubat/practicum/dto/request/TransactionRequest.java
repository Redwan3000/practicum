package com.iubat.practicum.dto.request;

import com.iubat.practicum.enums.TransactionCategory;
import com.iubat.practicum.enums.TransactionType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class TransactionRequest {

    @NotBlank(message = "Item name is required")
    private String itemName;

    private String description;

    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be positive")
    private BigDecimal amount;

    @NotNull(message = "Date is required")
    private LocalDate date;

    @NotNull(message = "Transaction type is required")
    private TransactionType transactionType;

    private TransactionCategory category = TransactionCategory.OTHER;

    @NotNull(message = "Account ID is required")
    private Long accountId;

    // only for TRANSFER — destination account
    private Long destinationAccountId;
}
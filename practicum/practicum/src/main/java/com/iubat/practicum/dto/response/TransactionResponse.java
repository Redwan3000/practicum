package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.TransactionCategory;
import com.iubat.practicum.enums.TransactionType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class TransactionResponse {
    private Long                id;
    private Long                userId;
    private Long                accountId;
    private String              accountNumber;
    private String              providerName;
    private String              paymentMethod;
    private Long                destinationAccountId;
    private String              itemName;
    private String              description;
    private BigDecimal          amount;
    private LocalDate           date;
    private TransactionType     transactionType;
    private TransactionCategory category;
    private LocalDateTime       createdAt;
}
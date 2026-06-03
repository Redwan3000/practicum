package com.iubat.practicum.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
public class FullReportResponse {
    private Long                      userId;
    private String                    fullName;
    private String                    email;
    private String                    phone;
    private String                    role;
    private BigDecimal                totalIncome;
    private BigDecimal                totalExpense;
    private BigDecimal                netSavings;
    private int                       transactionCount;
    private int                       incomeCount;
    private int                       expenseCount;
    private List<AccountResponse>     accounts;
    private List<TransactionResponse> transactions;
    private String                    period;
    private String                    type;
    private LocalDate                 from;
    private LocalDate                 to;
}
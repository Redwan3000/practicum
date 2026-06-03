package com.iubat.practicum.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
public class UserReportResponse {
    private AdminUserResponse         userDetails;
    private List<AccountResponse>     accounts;
    private List<TransactionResponse> transactions;
    private BigDecimal                totalIncome;
    private BigDecimal                totalExpense;
    private BigDecimal                netSavings;
    private int                       transactionCount;
    private int                       incomeCount;
    private int                       expenseCount;
    private String                    period;
    private LocalDate                 from;
    private LocalDate                 to;
}
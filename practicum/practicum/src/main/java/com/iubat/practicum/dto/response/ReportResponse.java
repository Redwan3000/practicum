package com.iubat.practicum.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class ReportResponse {
    private BigDecimal                   totalIncome;
    private BigDecimal                   totalExpense;
    private BigDecimal                   netSavings;
    private int                          transactionCount;
    private int                          incomeCount;
    private int                          expenseCount;
    private List<TransactionResponse>    transactions;
    private Map<String, BigDecimal>      categoryBreakdown;
    private List<Map<String, Object>>    dailyData;
}
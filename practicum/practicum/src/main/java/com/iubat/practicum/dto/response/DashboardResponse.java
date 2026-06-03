package com.iubat.practicum.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class DashboardResponse {
    private BigDecimal              totalBalance;
    private BigDecimal              monthlyIncome;
    private BigDecimal              monthlyExpense;
    private int                     savingsRate;
    private List<TransactionResponse> recentTransactions;
    private List<AccountResponse>   accounts;
    private List<SubUserResponse>   members;
    private Map<String, BigDecimal> categoryBreakdown;
    private List<Map<String, Object>> cashFlowData;
}
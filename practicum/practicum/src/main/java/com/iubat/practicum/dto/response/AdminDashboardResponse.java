package com.iubat.practicum.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class AdminDashboardResponse {
    private long                      totalUsers;
    private long                      activeUsers;
    private long                      totalAccounts;
    private long                      flaggedAccounts;
    private long                      totalTransactions;
    private BigDecimal                totalVolume;
    private List<AdminUserResponse>   topSpenders;
    private List<AccountResponse>     flaggedAccountList;
    private List<TransactionResponse> recentTransactions;
    private List<Map<String,Object>>  cashFlowData;
}
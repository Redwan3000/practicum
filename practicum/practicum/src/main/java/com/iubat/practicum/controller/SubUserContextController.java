package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.AccountRequest;
import com.iubat.practicum.dto.request.TransactionRequest;
import com.iubat.practicum.dto.response.*;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.AccountService;
import com.iubat.practicum.service.SubUserContextService;
import com.iubat.practicum.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/subuser")
@RequiredArgsConstructor
@PreAuthorize("hasRole('SUBUSER')")
public class SubUserContextController {

    private final SubUserContextService subUserContextService;
    private final TransactionService    transactionService;
    private final AccountService        accountService;
    private final SecurityUtils         securityUtils;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboard() {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
            subUserContextService.getDashboard(userId));
    }

    @GetMapping("/transactions")
    public ResponseEntity<PageResponse<TransactionResponse>> getTransactions(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "13") int size) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
            subUserContextService.getTransactions(userId, page, size));
    }

    @PostMapping("/transactions")
    public ResponseEntity<TransactionResponse> createTransaction(
            @Valid @RequestBody TransactionRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
            transactionService.createTransaction(userId, request));
    }

    @GetMapping("/accounts")
    public ResponseEntity<List<AccountResponse>> getAccounts() {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
            subUserContextService.getAccounts(userId));
    }

    @PostMapping("/accounts")
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody AccountRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
            accountService.createAccount(userId, request));
    }

    @GetMapping("/spending-limit")
    public ResponseEntity<Map<String, Object>> getSpendingLimit() {
        Long userId = securityUtils.getCurrentUserId();
        BigDecimal limit = subUserContextService.getSpendingLimit(userId);
        BigDecimal spent = subUserContextService.getMonthlySpent(userId);
        return ResponseEntity.ok(Map.of(
            "spendingLimit",  limit != null ? limit : "none",
            "monthlySpent",   spent,
            "percentageUsed", limit != null
                ? spent.multiply(BigDecimal.valueOf(100))
                       .divide(limit, 0, java.math.RoundingMode.HALF_UP)
                : 0
        ));
    }
}
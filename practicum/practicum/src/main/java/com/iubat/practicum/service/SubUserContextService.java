package com.iubat.practicum.service;

import com.iubat.practicum.dto.response.AccountResponse;
import com.iubat.practicum.dto.response.DashboardResponse;
import com.iubat.practicum.dto.response.TransactionResponse;
import com.iubat.practicum.dto.response.PageResponse;
import com.iubat.practicum.entity.SubUser;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.repository.SubUserRepository;
import com.iubat.practicum.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubUserContextService {

    private final SubUserRepository     subUserRepository;
    private final AccountRepository     accountRepository;
    private final TransactionRepository transactionRepository;
    private final AccountService        accountService;
    private final TransactionService    transactionService;

    // find subUser entity by linked userId
    private SubUser getSubUserByUserId(Long userId) {
        return subUserRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("SubUser not found"));
    }

    // ── Dashboard ────────────────────────────────────────────────
    public DashboardResponse getDashboard(Long userId) {
        SubUser subUser = getSubUserByUserId(userId);

        // Own accounts
        List<AccountResponse> ownAccounts =
                accountRepository.findByUserId(userId)
                        .stream().map(accountService::toResponse).toList();

        // Assigned accounts from main user
        List<AccountResponse> assignedAccounts =
                subUser.getAssignedAccountIds().stream()
                        .map(id -> accountRepository.findById(id).orElse(null))
                        .filter(a -> a != null)
                        .map(accountService::toResponse)
                        .toList();

        List<AccountResponse> allAccounts = new ArrayList<>();
        allAccounts.addAll(ownAccounts);
        allAccounts.addAll(assignedAccounts);

        BigDecimal totalBalance = ownAccounts.stream()
                .map(AccountResponse::getCurrentBalance)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Monthly stats
        YearMonth current   = YearMonth.now();
        LocalDate startDate = current.atDay(1);
        LocalDate endDate   = current.atEndOfMonth();

        BigDecimal income = transactionRepository
                .sumByUserIdAndTypeAndDateBetween(
                        userId, TransactionType.INCOME, startDate, endDate);
        BigDecimal expense = transactionRepository
                .sumByUserIdAndTypeAndDateBetween(
                        userId, TransactionType.EXPENSE, startDate, endDate);

        if (income  == null) income  = BigDecimal.ZERO;
        if (expense == null) expense = BigDecimal.ZERO;

        // Recent transactions
        List<TransactionResponse> recentTrx = transactionRepository
                .findByUserId(userId,
                        PageRequest.of(0, 5, Sort.by("createdAt").descending()))
                .getContent()
                .stream()
                .map(transactionService::toResponse)
                .toList();

        return DashboardResponse.builder()
                .totalBalance(totalBalance)
                .monthlyIncome(income)
                .monthlyExpense(expense)
                .savingsRate(0)
                .recentTransactions(recentTrx)
                .accounts(allAccounts)
                .members(List.of())
                .build();
    }

    // ── Transactions ─────────────────────────────────────────────
    public PageResponse<TransactionResponse> getTransactions(
            Long userId, int page, int size) {

        Page<com.iubat.practicum.entity.Transaction> trxs =
                transactionRepository.findByUserId(userId,
                        PageRequest.of(page, size,
                                Sort.by("createdAt").descending()));

        return PageResponse.<TransactionResponse>builder()
                .content(trxs.getContent().stream()
                        .map(transactionService::toResponse).toList())
                .currentPage(page)
                .totalPages(trxs.getTotalPages())
                .totalElements(trxs.getTotalElements())
                .pageSize(size)
                .build();
    }

    // ── Accounts ─────────────────────────────────────────────────
    public List<AccountResponse> getAccounts(Long userId) {
        SubUser subUser = getSubUserByUserId(userId);

        List<AccountResponse> own = accountRepository.findByUserId(userId)
                .stream().map(accountService::toResponse).toList();

        List<AccountResponse> assigned = subUser.getAssignedAccountIds()
                .stream()
                .map(id -> accountRepository.findById(id).orElse(null))
                .filter(a -> a != null)
                .map(accountService::toResponse)
                .toList();

        List<AccountResponse> all = new ArrayList<>();
        all.addAll(own);
        all.addAll(assigned);
        return all;
    }

    // ── Spending limit info ───────────────────────────────────────
    public BigDecimal getMonthlySpent(Long userId) {
        YearMonth current   = YearMonth.now();
        BigDecimal spent = transactionRepository
                .sumByUserIdAndTypeAndDateBetween(
                        userId,
                        TransactionType.EXPENSE,
                        current.atDay(1),
                        current.atEndOfMonth());
        return spent != null ? spent : BigDecimal.ZERO;
    }

    public BigDecimal getSpendingLimit(Long userId) {
        SubUser subUser = getSubUserByUserId(userId);
        return subUser.getSpendingLimit();
    }
}
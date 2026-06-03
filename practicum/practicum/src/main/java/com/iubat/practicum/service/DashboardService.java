package com.iubat.practicum.service;

import com.iubat.practicum.dto.response.DashboardResponse;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.repository.SubUserRepository;
import com.iubat.practicum.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final AccountRepository     accountRepository;
    private final TransactionRepository transactionRepository;
    private final SubUserRepository     subUserRepository;
    private final AccountService        accountService;
    private final TransactionService    transactionService;
    private final SubUserService        subUserService;

    public DashboardResponse getDashboard(Long userId) {

        BigDecimal totalBalance = accountRepository.findByUserId(userId)
                .stream()
                .map(a -> a.getCurrentBalance())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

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

        int savingsRate = income.compareTo(BigDecimal.ZERO) > 0
                ? income.subtract(expense)
                  .multiply(BigDecimal.valueOf(100))
                  .divide(income, 0, java.math.RoundingMode.HALF_UP)
                  .intValue()
                : 0;

        // Cash flow last 6 months
        List<Map<String, Object>> cashFlow = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            YearMonth m  = YearMonth.now().minusMonths(i);
            LocalDate s  = m.atDay(1);
            LocalDate e  = m.atEndOfMonth();
            String label = m.format(DateTimeFormatter.ofPattern("MMM"));

            BigDecimal inc = transactionRepository
                    .sumByUserIdAndTypeAndDateBetween(
                            userId, TransactionType.INCOME, s, e);
            BigDecimal exp = transactionRepository
                    .sumByUserIdAndTypeAndDateBetween(
                            userId, TransactionType.EXPENSE, s, e);

            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("month",   label);
            entry.put("income",  inc != null ? inc : BigDecimal.ZERO);
            entry.put("expense", exp != null ? exp : BigDecimal.ZERO);
            cashFlow.add(entry);
        }

        // Category breakdown (current month expenses)
        Map<String, BigDecimal> categoryBreakdown = new LinkedHashMap<>();
        transactionRepository.findByUserId(userId)
                .stream()
                .filter(t -> t.getTransactionType() == TransactionType.EXPENSE)
                .filter(t -> !t.getDate().isBefore(startDate) &&
                        !t.getDate().isAfter(endDate))
                .forEach(t -> categoryBreakdown.merge(
                        t.getCategory().name(),
                        t.getAmount(),
                        BigDecimal::add
                ));

        // Recent 5 transactions
        var recentTrx = transactionRepository
                .findByUserId(userId,
                        PageRequest.of(0, 5,
                                Sort.by("createdAt").descending()))
                .getContent()
                .stream()
                .map(transactionService::toResponse)
                .toList();

        var accounts = accountService.getAccountsByUser(userId);
        var members  = subUserService.getSubUsers(userId);

        return DashboardResponse.builder()
                .totalBalance(totalBalance)
                .monthlyIncome(income)
                .monthlyExpense(expense)
                .savingsRate(savingsRate)
                .recentTransactions(recentTrx)
                .accounts(accounts)
                .members(members)
                .categoryBreakdown(categoryBreakdown)
                .cashFlowData(cashFlow)
                .build();
    }
}
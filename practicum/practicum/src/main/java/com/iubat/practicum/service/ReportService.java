package com.iubat.practicum.service;

import com.iubat.practicum.dto.response.AccountResponse;
import com.iubat.practicum.dto.response.ReportResponse;
import com.iubat.practicum.dto.response.TransactionResponse;
import com.iubat.practicum.entity.Transaction;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.SubUserRepository;
import com.iubat.practicum.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;
import com.iubat.practicum.dto.response.FullReportResponse;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.dto.response.FullReportResponse;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.repository.UserRepository;
import com.iubat.practicum.service.AccountService;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.Comparator;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final TransactionRepository transactionRepository;
    private final SubUserRepository     subUserRepository;
    private final TransactionService    transactionService;
    private final UserRepository    userRepository;
    private final AccountRepository accountRepository;
    private final AccountService    accountService;

    public ReportResponse getReport(
            Long   userId,
            String month,
            String type,
            String category,
            String memberId
    ) {
        // Visible user IDs
        List<Long> subUserIds = subUserRepository
                .findByParentUserId(userId)
                .stream()
                .map(su -> su.getUser() != null ? su.getUser().getId() : null)
                .filter(Objects::nonNull)
                .toList();

        List<Long> allUserIds = new ArrayList<>();
        allUserIds.add(userId);
        allUserIds.addAll(subUserIds);

        // If filtering by specific member
        if (memberId != null && !memberId.equals("ALL")) {
            allUserIds = List.of(Long.parseLong(memberId));
        }

        // Date range
        LocalDate startDate = null;
        LocalDate endDate   = null;
        if (month != null && !month.equals("ALL")) {
            YearMonth ym = YearMonth.parse(month);
            startDate = ym.atDay(1);
            endDate   = ym.atEndOfMonth();
        }

        // Fetch all for report (no pagination)
        final LocalDate sd = startDate;
        final LocalDate ed = endDate;
        final List<Long> finalUserIds = allUserIds;

        List<Transaction> all = transactionRepository
                .findByUserIdIn(finalUserIds)
                .stream()
                .filter(t -> sd == null || !t.getDate().isBefore(sd))
                .filter(t -> ed == null || !t.getDate().isAfter(ed))
                .filter(t -> type == null || type.equals("ALL") ||
                        t.getTransactionType().name().equals(type))
                .filter(t -> category == null || category.equals("ALL") ||
                        t.getCategory().name().equals(category))
                .sorted(Comparator.comparing(Transaction::getDate).reversed())
                .toList();

        BigDecimal totalIncome = all.stream()
                .filter(t -> t.getTransactionType() == TransactionType.INCOME)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpense = all.stream()
                .filter(t -> t.getTransactionType() == TransactionType.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal netSavings = totalIncome.subtract(totalExpense);

        int incomeCount  = (int) all.stream()
                .filter(t -> t.getTransactionType() == TransactionType.INCOME)
                .count();
        int expenseCount = (int) all.stream()
                .filter(t -> t.getTransactionType() == TransactionType.EXPENSE)
                .count();

        // Category breakdown
        Map<String, BigDecimal> categoryBreakdown = all.stream()
                .filter(t -> t.getTransactionType() == TransactionType.EXPENSE)
                .collect(Collectors.groupingBy(
                        t -> t.getCategory().name(),
                        Collectors.reducing(BigDecimal.ZERO,
                                Transaction::getAmount, BigDecimal::add)
                ));

        // Daily data
        Map<LocalDate, BigDecimal[]> dailyMap = new TreeMap<>();
        all.forEach(t -> {
            dailyMap.computeIfAbsent(t.getDate(),
                    k -> new BigDecimal[]{BigDecimal.ZERO, BigDecimal.ZERO});
            if (t.getTransactionType() == TransactionType.INCOME)
                dailyMap.get(t.getDate())[0] =
                        dailyMap.get(t.getDate())[0].add(t.getAmount());
            if (t.getTransactionType() == TransactionType.EXPENSE)
                dailyMap.get(t.getDate())[1] =
                        dailyMap.get(t.getDate())[1].add(t.getAmount());
        });

        List<Map<String, Object>> dailyData = dailyMap.entrySet().stream()
                .map(e -> {
                    Map<String, Object> m = new LinkedHashMap<>();
                    m.put("date",    e.getKey().getDayOfMonth());
                    m.put("income",  e.getValue()[0]);
                    m.put("expense", e.getValue()[1]);
                    return m;
                }).toList();

        List<TransactionResponse> responses = all.stream()
                .map(transactionService::toResponse)
                .toList();

        return ReportResponse.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .netSavings(netSavings)
                .transactionCount(all.size())
                .incomeCount(incomeCount)
                .expenseCount(expenseCount)
                .transactions(responses)
                .categoryBreakdown(categoryBreakdown)
                .dailyData(dailyData)
                .build();
    }



    public FullReportResponse getFullReport(
            Long   requesterId,
            Long   targetUserId,
            String period,
            String type
    ) {
        // Security: requester can only query own ID or their subusers
        if (!requesterId.equals(targetUserId)) {
            boolean isSubUser = subUserRepository
                    .findByParentUserId(requesterId)
                    .stream()
                    .anyMatch(su -> su.getUser() != null &&
                            su.getUser().getId().equals(targetUserId));
            if (!isSubUser) {
                throw new RuntimeException("Not authorized to view this report");
            }
        }

        User user = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Date range from period
        LocalDate startDate;
        LocalDate endDate = LocalDate.now();

        switch (period == null ? "THIS_MONTH" : period.toUpperCase()) {
            case "LAST_6_MONTHS" ->
                    startDate = YearMonth.now().minusMonths(5).atDay(1);
            case "LAST_YEAR" ->
                    startDate = LocalDate.now().minusYears(1).withDayOfMonth(1);
            default ->
                    startDate = YearMonth.now().atDay(1);
        }

        final LocalDate sd = startDate;
        final LocalDate ed = endDate;
        final String    t  = (type != null && !type.equals("ALL")) ? type : null;

        List<com.iubat.practicum.entity.Transaction> rawTrx =
                transactionRepository.findByUserId(targetUserId)
                        .stream()
                        .filter(tx -> !tx.getDate().isBefore(sd) &&
                                !tx.getDate().isAfter(ed))
                        .filter(tx -> t == null ||
                                tx.getTransactionType().name().equals(t))
                        .sorted(Comparator.comparing(
                                        com.iubat.practicum.entity.Transaction::getDate)
                                .reversed())
                        .toList();

        BigDecimal income = rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.INCOME)
                .map(com.iubat.practicum.entity.Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal expense = rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.EXPENSE)
                .map(com.iubat.practicum.entity.Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        List<AccountResponse> accounts = accountRepository
                .findByUserId(targetUserId)
                .stream()
                .map(accountService::toResponse)
                .toList();

        return FullReportResponse.builder()
                .userId(user.getId())
                .fullName(user.getFirstName() + " " + user.getLastName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole().name())
                .totalIncome(income)
                .totalExpense(expense)
                .netSavings(income.subtract(expense))
                .transactionCount(rawTrx.size())
                .incomeCount((int) rawTrx.stream()
                        .filter(tx -> tx.getTransactionType() == TransactionType.INCOME)
                        .count())
                .expenseCount((int) rawTrx.stream()
                        .filter(tx -> tx.getTransactionType() == TransactionType.EXPENSE)
                        .count())
                .accounts(accounts)
                .transactions(rawTrx.stream()
                        .map(transactionService::toResponse).toList())
                .period(period)
                .type(type)
                .from(startDate)
                .to(endDate)
                .build();
    }
}
package com.iubat.practicum.service;

import com.iubat.practicum.dto.request.RegisterRequest;
import com.iubat.practicum.dto.response.*;
import com.iubat.practicum.entity.Account;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.enums.Role;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Comparator;
@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository        userRepository;
    private final AccountRepository     accountRepository;
    private final TransactionRepository transactionRepository;
    private final SubUserRepository     subUserRepository;
    private final AccountService        accountService;
    private final TransactionService    transactionService;
    private final PasswordEncoder       passwordEncoder;

    // in-memory platform settings
    private final Map<String, Object> platformSettings =
            new ConcurrentHashMap<>(Map.of(
                    "allowRegistrations",  true,
                    "allowAccountCreation",true,
                    "allowMFS",            true,
                    "maintenanceMode",     false
            ));

    // ── Dashboard ────────────────────────────────────────────────
    public AdminDashboardResponse getDashboard() {

        long totalUsers      = userRepository.count();
        long activeUsers     = userRepository.countByActive(true);
        long totalAccounts   = accountRepository.count();
        long flaggedAccounts = accountRepository.countByStatusIn(List.of(
                AccountStatus.SUSPENDED,
                AccountStatus.INACTIVE,
                AccountStatus.PENDING
        ));
        long totalTransactions = transactionRepository.count();

        BigDecimal totalVolume = transactionRepository.findAll()
                .stream()
                .map(t -> t.getAmount())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Cash flow last 6 months
        List<Map<String, Object>> cashFlow = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            YearMonth m     = YearMonth.now().minusMonths(i);
            LocalDate s     = m.atDay(1);
            LocalDate e     = m.atEndOfMonth();
            String    label = m.format(DateTimeFormatter.ofPattern("MMM"));

            BigDecimal inc = transactionRepository
                    .sumAllByTypeAndDateBetween(TransactionType.INCOME, s, e);
            BigDecimal exp = transactionRepository
                    .sumAllByTypeAndDateBetween(TransactionType.EXPENSE, s, e);

            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("month",   label);
            entry.put("income",  inc != null ? inc : BigDecimal.ZERO);
            entry.put("expense", exp != null ? exp : BigDecimal.ZERO);
            cashFlow.add(entry);
        }

        // Top spenders — only users who actually spent money
        List<AdminUserResponse> topSpenders = userRepository.findAll()
                .stream()
                .map(u -> {
                    BigDecimal spent = transactionRepository
                            .sumAllExpensesByUserId(u.getId());
                    return AdminUserResponse.builder()
                            .id(u.getId())
                            .username(u.getUsername())
                            .fullName(u.getFirstName() + " " + u.getLastName())
                            .email(u.getEmail())
                            .role(u.getRole())
                            .active(u.getActive())
                            .accountCount(
                                    accountRepository.countByUserId(u.getId()))
                            .totalSpent(spent != null ? spent : BigDecimal.ZERO)
                            .createdAt(u.getCreatedAt())
                            .build();
                })
                .filter(u -> u.getTotalSpent().compareTo(BigDecimal.ZERO) > 0)
                .sorted(Comparator.comparing(
                        AdminUserResponse::getTotalSpent).reversed())
                .limit(5)
                .toList();

        // Flagged accounts
        List<AccountResponse> flaggedList = accountRepository
                .findByStatusIn(List.of(
                        AccountStatus.SUSPENDED,
                        AccountStatus.INACTIVE,
                        AccountStatus.PENDING
                ))
                .stream()
                .limit(4)
                .map(accountService::toResponse)
                .toList();

        // Recent transactions
        List<TransactionResponse> recentTrx = transactionRepository
                .findAll(PageRequest.of(0, 5,
                        Sort.by("createdAt").descending()))
                .getContent()
                .stream()
                .map(transactionService::toResponse)
                .toList();

        return AdminDashboardResponse.builder()
                .totalUsers(totalUsers)
                .activeUsers(activeUsers)
                .totalAccounts(totalAccounts)
                .flaggedAccounts(flaggedAccounts)
                .totalTransactions(totalTransactions)
                .totalVolume(totalVolume)
                .topSpenders(topSpenders)
                .flaggedAccountList(flaggedList)
                .recentTransactions(recentTrx)
                .cashFlowData(cashFlow)
                .build();
    }

    // ── Users ────────────────────────────────────────────────────
    public List<AdminUserResponse> getAllUsers(String keyword) {
        List<User> users = (keyword == null || keyword.isBlank())
                ? userRepository.findAll()
                : userRepository.findByKeyword(keyword);

        return users.stream().map(u -> {
            BigDecimal spent = transactionRepository
                    .sumAllExpensesByUserId(u.getId());
            return AdminUserResponse.builder()
                    .id(u.getId())
                    .username(u.getUsername())
                    .fullName(u.getFirstName() + " " + u.getLastName())
                    .email(u.getEmail())
                    .phone(u.getPhone())
                    .role(u.getRole())
                    .active(u.getActive())
                    .accountCount(accountRepository.countByUserId(u.getId()))
                    .totalSpent(spent != null ? spent : BigDecimal.ZERO)
                    .createdAt(u.getCreatedAt())
                    .build();
        }).toList();
    }

    public AdminUserResponse updateUserStatus(Long userId, boolean active) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(active);
        User saved = userRepository.save(user);

        BigDecimal spent = transactionRepository
                .sumAllExpensesByUserId(saved.getId());

        return AdminUserResponse.builder()
                .id(saved.getId())
                .username(saved.getUsername())
                .fullName(saved.getFirstName() + " " + saved.getLastName())
                .email(saved.getEmail())
                .role(saved.getRole())
                .active(saved.getActive())
                .accountCount(accountRepository.countByUserId(saved.getId()))
                .totalSpent(spent != null ? spent : BigDecimal.ZERO)
                .createdAt(saved.getCreatedAt())
                .build();
    }

    // ── Accounts ─────────────────────────────────────────────────
    public PageResponse<AccountResponse> getAllAccounts(
            String keyword, int page, int size) {
        Page<Account> accounts = (keyword == null || keyword.isBlank())
                ? accountRepository.findAll(
                PageRequest.of(page, size,
                        Sort.by("createdAt").descending()))
                : accountRepository.findByKeyword(
                keyword,
                PageRequest.of(page, size,
                        Sort.by("createdAt").descending()));

        return PageResponse.<AccountResponse>builder()
                .content(accounts.getContent().stream()
                        .map(accountService::toResponse).toList())
                .currentPage(page)
                .totalPages(accounts.getTotalPages())
                .totalElements(accounts.getTotalElements())
                .pageSize(size)
                .build();
    }

    public AccountResponse updateAccountStatus(Long accountId,
                                               AccountStatus status) {
        return accountService.updateStatus(accountId, status);
    }

    // ── Transactions ─────────────────────────────────────────────
    public PageResponse<TransactionResponse> getAllTransactions(
            String keyword, int page, int size) {

        // fetch all sorted, filter in Java to avoid PostgreSQL lower(bytea) issue
        List<com.iubat.practicum.entity.Transaction> all =
                transactionRepository.findAll(
                        Sort.by("createdAt").descending());

        final String kw = (keyword != null && !keyword.isBlank())
                ? keyword.toLowerCase() : null;

        List<com.iubat.practicum.entity.Transaction> filtered = kw == null
                ? all
                : all.stream()
                .filter(t ->
                        t.getItemName().toLowerCase().contains(kw)
                        || (t.getDescription() != null &&
                                t.getDescription().toLowerCase().contains(kw))
                        || t.getAccount().getProviderName().toLowerCase().contains(kw)
                        || t.getAccount().getPaymentMethod().toLowerCase().contains(kw)
                        || t.getTransactionType().name().toLowerCase().contains(kw)
                        || t.getCategory().name().toLowerCase().contains(kw)
                        || String.valueOf(t.getId()).contains(kw)
                        || String.valueOf(t.getUser().getId()).contains(kw)
                )
                .toList();

        int total     = filtered.size();
        int pages     = (int) Math.ceil((double) total / size);
        int fromIndex = Math.min(page * size, total);
        int toIndex   = Math.min(fromIndex + size, total);

        return PageResponse.<TransactionResponse>builder()
                .content(filtered.subList(fromIndex, toIndex)
                        .stream().map(transactionService::toResponse).toList())
                .currentPage(page)
                .totalPages(pages)
                .totalElements(total)
                .pageSize(size)
                .build();
    }

    // Admin delete — no ownership check
    @Transactional
    public void deleteAnyTransaction(Long transactionId) {
        com.iubat.practicum.entity.Transaction t =
                transactionRepository.findById(transactionId)
                        .orElseThrow(() ->
                                new RuntimeException("Transaction not found"));

        com.iubat.practicum.entity.Account account = t.getAccount();
        if (t.getTransactionType() == TransactionType.EXPENSE) {
            account.setCurrentBalance(
                    account.getCurrentBalance().add(t.getAmount()));
            accountRepository.save(account);
        } else if (t.getTransactionType() == TransactionType.INCOME) {
            account.setCurrentBalance(
                    account.getCurrentBalance().subtract(t.getAmount()));
            accountRepository.save(account);
        } else if (t.getTransactionType() == TransactionType.TRANSFER) {
            account.setCurrentBalance(
                    account.getCurrentBalance().add(t.getAmount()));
            accountRepository.save(account);
            if (t.getDestinationAccountId() != null) {
                accountRepository.findById(t.getDestinationAccountId())
                        .ifPresent(dest -> {
                            dest.setCurrentBalance(
                                    dest.getCurrentBalance().subtract(t.getAmount()));
                            accountRepository.save(dest);
                        });
            }
        }

        transactionRepository.delete(t);
    }

    // ── SubUsers ─────────────────────────────────────────────────
    public List<SubUserResponse> getAllSubUsers() {
        return subUserRepository.findAll()
                .stream()
                .map(su -> SubUserResponse.builder()
                        .id(su.getId())
                        .parentUserId(su.getParentUser().getId())
                        .name(su.getName())
                        .email(su.getEmail())
                        .phone(su.getPhone())
                        .relation(su.getRelation())
                        .spendingLimit(su.getSpendingLimit())
                        .assignedAccountIds(su.getAssignedAccountIds())
                        .status(su.getStatus())
                        .createdAt(su.getCreatedAt())
                        .build())
                .toList();
    }

    public SubUserResponse updateSubUserStatus(Long id, AccountStatus status) {
        com.iubat.practicum.entity.SubUser su =
                subUserRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Member not found"));
        su.setStatus(status);
        subUserRepository.save(su);
        return SubUserResponse.builder()
                .id(su.getId())
                .parentUserId(su.getParentUser().getId())
                .name(su.getName())
                .email(su.getEmail())
                .phone(su.getPhone())
                .relation(su.getRelation())
                .spendingLimit(su.getSpendingLimit())
                .assignedAccountIds(su.getAssignedAccountIds())
                .status(su.getStatus())
                .createdAt(su.getCreatedAt())
                .build();
    }

    // ── Platform settings ─────────────────────────────────────────
    public Map<String, Object> getPlatformSettings() {
        return new HashMap<>(platformSettings);
    }

    public Map<String, Object> updatePlatformSettings(
            Map<String, Object> newSettings) {
        platformSettings.putAll(newSettings);
        return new HashMap<>(platformSettings);
    }

    // ── Clear all transactions ────────────────────────────────────
    @Transactional
    public void clearAllTransactions(String password, Long adminId) {
        verifyAdminPassword(password, adminId);

        // Reset all account balances first
        accountRepository.findAll().forEach(acc -> {
            acc.setCurrentBalance(BigDecimal.ZERO);
            accountRepository.save(acc);
        });

        transactionRepository.deleteAll();
    }

    // ── Reset platform data ───────────────────────────────────────
    @Transactional
    public void resetPlatformData(String password, Long adminId) {
        verifyAdminPassword(password, adminId);

        transactionRepository.deleteAll();
        subUserRepository.deleteAll();

        // delete non-admin accounts
        userRepository.findAll().stream()
                .filter(u -> u.getRole() != Role.ADMIN)
                .forEach(u -> {
                    accountRepository.findByUserId(u.getId())
                            .forEach(accountRepository::delete);
                    userRepository.delete(u);
                });
    }

    // ── Create admin ──────────────────────────────────────────────
    public AuthResponse createAdmin(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already taken");
        }
        User admin = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .username(request.getUsername())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ADMIN)
                .active(true)
                .build();
        User saved = userRepository.save(admin);
        return AuthResponse.builder()
                .userId(saved.getId())
                .username(saved.getUsername())
                .fullName(saved.getFirstName() + " " + saved.getLastName())
                .role(saved.getRole())
                .message("Admin created successfully")
                .build();
    }

    private void verifyAdminPassword(String password, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        if (!passwordEncoder.matches(password, admin.getPassword())) {
            throw new RuntimeException("Incorrect password");
        }
    }


    public UserReportResponse getUserReport(Long targetUserId,
                                            String period,
                                            String type) {

        User user = userRepository.findById(targetUserId)
                .orElseThrow(() ->
                        new RuntimeException("User not found with ID: " + targetUserId));

        LocalDate startDate;
        LocalDate endDate = LocalDate.now();

        if ("LAST_6_MONTHS".equalsIgnoreCase(period)) {
            startDate = YearMonth.now().minusMonths(5).atDay(1);
        } else if ("LAST_YEAR".equalsIgnoreCase(period)) {
            startDate = LocalDate.now().minusYears(1).withDayOfMonth(1);
        } else {
            startDate = YearMonth.now().atDay(1);
        }

        BigDecimal spent = transactionRepository
                .sumAllExpensesByUserId(targetUserId);

        AdminUserResponse userDetails = AdminUserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFirstName() + " " + user.getLastName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .active(user.getActive())
                .accountCount(accountRepository.countByUserId(targetUserId))
                .totalSpent(spent != null ? spent : BigDecimal.ZERO)
                .createdAt(user.getCreatedAt())
                .build();

        List<AccountResponse> accounts = accountRepository
                .findByUserId(targetUserId)
                .stream()
                .map(accountService::toResponse)
                .toList();

        final LocalDate sd     = startDate;
        final LocalDate ed     = endDate;
        final String    filter = (type != null && !type.equals("ALL"))
                ? type : null;   // ← renamed from 't' to 'filter'

        List<com.iubat.practicum.entity.Transaction> rawTrx =
                transactionRepository.findByUserId(targetUserId)
                        .stream()
                        .filter(tx -> !tx.getDate().isBefore(sd) &&
                                !tx.getDate().isAfter(ed))
                        .filter(tx -> filter == null ||   // ← 'filter', not 't'
                                tx.getTransactionType().name().equals(filter))
                        .sorted(Comparator.comparing(
                                        com.iubat.practicum.entity.Transaction::getDate)
                                .reversed())
                        .toList();

        List<TransactionResponse> transactions = rawTrx.stream()
                .map(transactionService::toResponse)
                .toList();

        // ← renamed lambda params from 't' to 'tx' everywhere below
        BigDecimal totalIncome = rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.INCOME)
                .map(com.iubat.practicum.entity.Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpense = rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.EXPENSE)
                .map(com.iubat.practicum.entity.Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int incomeCount = (int) rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.INCOME)
                .count();
        int expenseCount = (int) rawTrx.stream()
                .filter(tx -> tx.getTransactionType() == TransactionType.EXPENSE)
                .count();

        return UserReportResponse.builder()
                .userDetails(userDetails)
                .accounts(accounts)
                .transactions(transactions)
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .netSavings(totalIncome.subtract(totalExpense))
                .transactionCount(rawTrx.size())
                .incomeCount(incomeCount)
                .expenseCount(expenseCount)
                .period(period)
                .from(startDate)
                .to(endDate)
                .build();
    }
}
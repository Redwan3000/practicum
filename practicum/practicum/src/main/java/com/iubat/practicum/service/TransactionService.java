package com.iubat.practicum.service;

import com.iubat.practicum.dto.request.TransactionRequest;
import com.iubat.practicum.dto.response.PageResponse;
import com.iubat.practicum.dto.response.TransactionResponse;
import com.iubat.practicum.entity.Account;
import com.iubat.practicum.entity.Transaction;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.TransactionCategory;
import com.iubat.practicum.enums.TransactionType;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.repository.SubUserRepository;
import com.iubat.practicum.repository.TransactionRepository;
import com.iubat.practicum.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountRepository     accountRepository;
    private final UserRepository        userRepository;
    private final SubUserRepository     subUserRepository;



    public PageResponse<TransactionResponse> getTransactions(
            Long   userId,
            String type,
            String category,
            String month,
            String keyword,
            int    page,
            int    size
    ) {
        List<Long> subUserLinkedIds = subUserRepository
                .findByParentUserIdOrderByIdAsc(userId)
                .stream()
                .filter(su -> su.getUser() != null)
                .map(su -> su.getUser().getId())
                .toList();

        List<Long> allUserIds = new ArrayList<>();
        allUserIds.add(userId);
        allUserIds.addAll(subUserLinkedIds);

        TransactionType typeEnum = (type != null && !type.equals("ALL"))
                ? TransactionType.valueOf(type) : null;

        LocalDate startDate = null;
        LocalDate endDate   = null;
        if (month != null && !month.equals("ALL")) {
            YearMonth ym = YearMonth.parse(month);
            startDate = ym.atDay(1);
            endDate   = ym.atEndOfMonth();
        }

        List<Transaction> all = transactionRepository
                .findByFilters(allUserIds, typeEnum, startDate, endDate);

        final String kw  = (keyword  != null && !keyword.isBlank())
                ? keyword.toLowerCase() : null;
        final String cat = (category != null && !category.equals("ALL"))
                ? category : null;

        List<Transaction> filtered = all.stream()
                .filter(t -> cat == null ||
                        t.getCategory().name().equals(cat))
                .filter(t -> kw == null ||
                        t.getItemName().toLowerCase().contains(kw) ||
                        (t.getDescription() != null &&
                                t.getDescription().toLowerCase().contains(kw)))
                .sorted(Comparator.comparing(Transaction::getCreatedAt).reversed())
                .toList();

        int total     = filtered.size();
        int pages     = (int) Math.ceil((double) total / size);
        int fromIndex = Math.min(page * size, total);
        int toIndex   = Math.min(fromIndex + size, total);

        return PageResponse.<TransactionResponse>builder()
                .content(filtered.subList(fromIndex, toIndex)
                        .stream().map(this::toResponse).toList())
                .currentPage(page)
                .totalPages(pages)
                .totalElements(total)
                .pageSize(size)
                .build();
    }

    // ── Create INCOME or EXPENSE ──────────────────────────────────
    @Transactional
    public TransactionResponse createTransaction(Long userId,
                                                 TransactionRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account account = accountRepository.findById(request.getAccountId())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        // spending limit check for subusers
        subUserRepository.findByUserId(userId).ifPresent(subUser -> {
            if (subUser.getSpendingLimit() != null &&
                    request.getTransactionType() == TransactionType.EXPENSE) {
                YearMonth current = YearMonth.now();
                BigDecimal spent = transactionRepository
                        .sumByUserIdAndTypeAndDateBetween(
                                userId, TransactionType.EXPENSE,
                                current.atDay(1), current.atEndOfMonth());
                if (spent == null) spent = BigDecimal.ZERO;
                if (spent.add(request.getAmount())
                        .compareTo(subUser.getSpendingLimit()) > 0) {
                    throw new RuntimeException(
                            "Exceeds monthly spending limit of "
                                    + subUser.getSpendingLimit());
                }
            }
        });

        // balance + account update
        if (request.getTransactionType() == TransactionType.EXPENSE) {
            if (account.getCurrentBalance().compareTo(request.getAmount()) < 0) {
                throw new RuntimeException(
                        "Insufficient balance. Available: "
                                + account.getCurrentBalance());
            }
            account.setCurrentBalance(
                    account.getCurrentBalance().subtract(request.getAmount()));
        }

        if (request.getTransactionType() == TransactionType.INCOME) {
            account.setCurrentBalance(
                    account.getCurrentBalance().add(request.getAmount()));
        }

        accountRepository.save(account);

        Transaction transaction = Transaction.builder()
                .user(user)
                .account(account)
                .itemName(request.getItemName())
                .description(request.getDescription())
                .amount(request.getAmount())
                .date(request.getDate())
                .transactionType(request.getTransactionType())
                .category(request.getCategory() != null
                        ? request.getCategory() : TransactionCategory.OTHER)
                .build();

        return toResponse(transactionRepository.save(transaction));
    }

    // ── Transfer between own accounts ─────────────────────────────
    @Transactional
    public TransactionResponse createTransfer(Long userId,
                                              TransactionRequest request) {
        if (request.getDestinationAccountId() == null) {
            throw new RuntimeException("Destination account is required for transfer");
        }
        if (request.getAccountId().equals(request.getDestinationAccountId())) {
            throw new RuntimeException("Source and destination accounts must be different");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account source = accountRepository.findById(request.getAccountId())
                .orElseThrow(() -> new RuntimeException("Source account not found"));

        Account destination = accountRepository
                .findById(request.getDestinationAccountId())
                .orElseThrow(() ->
                        new RuntimeException("Destination account not found"));

        // validate source belongs to user
        if (!source.getUser().getId().equals(userId)) {
            throw new RuntimeException("You do not own the source account");
        }

        // balance check
        if (source.getCurrentBalance().compareTo(request.getAmount()) < 0) {
            throw new RuntimeException(
                    "Insufficient balance. Available: "
                            + source.getCurrentBalance());
        }

        // deduct from source, add to destination
        source.setCurrentBalance(
                source.getCurrentBalance().subtract(request.getAmount()));
        destination.setCurrentBalance(
                destination.getCurrentBalance().add(request.getAmount()));

        accountRepository.save(source);
        accountRepository.save(destination);

        // create one TRANSFER transaction record
        Transaction transaction = Transaction.builder()
                .user(user)
                .account(source)
                .destinationAccountId(destination.getId())
                .itemName(request.getItemName() != null
                        ? request.getItemName() : "Transfer")
                .description(request.getDescription())
                .amount(request.getAmount())
                .date(request.getDate())
                .transactionType(TransactionType.TRANSFER)
                .category(TransactionCategory.OTHER)
                .build();

        return toResponse(transactionRepository.save(transaction));
    }

    // ── Delete transaction ────────────────────────────────────────
    @Transactional
    public void deleteTransaction(Long userId, Long transactionId) {
        Transaction t = transactionRepository.findById(transactionId)
                .orElseThrow(() ->
                        new RuntimeException("Transaction not found"));

        if (!t.getUser().getId().equals(userId)) {
            throw new RuntimeException("Not authorized");
        }

        Account account = t.getAccount();

        if (t.getTransactionType() == TransactionType.EXPENSE) {
            // reverse: add back to account
            account.setCurrentBalance(
                    account.getCurrentBalance().add(t.getAmount()));
            accountRepository.save(account);
        } else if (t.getTransactionType() == TransactionType.INCOME) {
            // reverse: deduct from account
            account.setCurrentBalance(
                    account.getCurrentBalance().subtract(t.getAmount()));
            accountRepository.save(account);
        } else if (t.getTransactionType() == TransactionType.TRANSFER) {
            // reverse transfer: add back to source, deduct from destination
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

    public TransactionResponse toResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .userId(t.getUser().getId())
                .accountId(t.getAccount().getId())
                .accountNumber(t.getAccount().getAccountNumber())
                .providerName(t.getAccount().getProviderName())
                .paymentMethod(t.getAccount().getPaymentMethod())
                .destinationAccountId(t.getDestinationAccountId())
                .itemName(t.getItemName())
                .description(t.getDescription())
                .amount(t.getAmount())
                .date(t.getDate())
                .transactionType(t.getTransactionType())
                .category(t.getCategory())
                .createdAt(t.getCreatedAt())
                .build();
    }


    @Transactional
    public TransactionResponse updateTransaction(Long userId, Long transactionId, TransactionRequest request) {
        Transaction t = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        if (!t.getUser().getId().equals(userId)) {
            throw new RuntimeException("Not authorized");
        }

        if (t.getTransactionType() == TransactionType.TRANSFER || request.getTransactionType() == TransactionType.TRANSFER) {
            throw new RuntimeException("Editing transfers is not supported. Please delete and recreate the transfer.");
        }

        Account account = t.getAccount();

        // 1. REVERSE the old transaction's effect on the balance
        if (t.getTransactionType() == TransactionType.EXPENSE) {
            account.setCurrentBalance(account.getCurrentBalance().add(t.getAmount()));
        } else if (t.getTransactionType() == TransactionType.INCOME) {
            account.setCurrentBalance(account.getCurrentBalance().subtract(t.getAmount()));
        }

        // 2. APPLY the new transaction's effect to the balance
        if (request.getTransactionType() == TransactionType.EXPENSE) {
            if (account.getCurrentBalance().compareTo(request.getAmount()) < 0) {
                throw new RuntimeException("Insufficient balance for updated amount.");
            }
            account.setCurrentBalance(account.getCurrentBalance().subtract(request.getAmount()));
        } else if (request.getTransactionType() == TransactionType.INCOME) {
            account.setCurrentBalance(account.getCurrentBalance().add(request.getAmount()));
        }

        accountRepository.save(account);

        // 3. Update the transaction details
        t.setItemName(request.getItemName());
        t.setDescription(request.getDescription());
        t.setAmount(request.getAmount());
        t.setDate(request.getDate());
        t.setTransactionType(request.getTransactionType());
        t.setCategory(request.getCategory() != null ? request.getCategory() : TransactionCategory.OTHER);

        return toResponse(transactionRepository.save(t));
    }
}
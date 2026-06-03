package com.iubat.practicum.service;

import com.iubat.practicum.dto.request.AccountRequest;
import com.iubat.practicum.dto.response.AccountResponse;
import com.iubat.practicum.entity.Account;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository    userRepository;

//    public List<AccountResponse> getAccountsByUser(Long userId) {
//        return accountRepository.findByUserId(userId)
//                .stream()
//                .map(this::toResponse)
//                .toList();
//    }
//
//    public List<AccountResponse> getAccountsByMethod(Long userId, String method) {
//        return accountRepository.findByUserIdAndPaymentMethod(userId, method)
//                .stream()
//                .map(this::toResponse)
//                .toList();
//    }

    public AccountResponse createAccount(Long userId, AccountRequest request) {
        if (accountRepository.existsByAccountNumber(request.getAccountNumber())) {
            throw new RuntimeException("Account number already exists");
        }

        // Only one cash wallet allowed
        if ("Cash".equalsIgnoreCase(request.getPaymentMethod())) {
            List<Account> cashAccounts = accountRepository
                    .findByUserIdAndPaymentMethod(userId, "Cash");
            if (!cashAccounts.isEmpty()) {
                throw new RuntimeException("You can only have one Cash Wallet");
            }
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account account = Account.builder()
                .user(user)
                .providerName(request.getProviderName())
                .paymentMethod(request.getPaymentMethod())
                .accountType(request.getAccountType())
                .accountNumber(request.getAccountNumber())
                .accountHolder(request.getAccountHolder())
                .nomineeName(request.getNomineeName())
                .currency(request.getCurrency())
                .currentBalance(request.getInitialBalance())
                .status(AccountStatus.ACTIVE)
                .build();

        return toResponse(accountRepository.save(account));
    }
//
//    public void deleteAccount(Long userId, Long accountId) {
//        Account account = accountRepository.findByIdAndUserId(accountId, userId)
//                .orElseThrow(() -> new RuntimeException("Account not found"));
//        accountRepository.delete(account);
//    }

    public AccountResponse updateStatus(Long accountId, AccountStatus status) {
        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        account.setStatus(status);
        return toResponse(accountRepository.save(account));
    }

    public AccountResponse toResponse(Account account) {
        return AccountResponse.builder()
                .id(account.getId())
                .userId(account.getUser().getId())
                .providerName(account.getProviderName())
                .paymentMethod(account.getPaymentMethod())
                .accountType(account.getAccountType())
                .accountNumber(account.getAccountNumber())
                .accountHolder(account.getAccountHolder())
                .nomineeName(account.getNomineeName())
                .currency(account.getCurrency())
                .currentBalance(account.getCurrentBalance())
                .status(account.getStatus())
                .createdAt(account.getCreatedAt())
                .build();
    }

    @Transactional
    public AccountResponse updateAccount(Long userId, Long accountId, AccountRequest request) {
        // 1. Find the account and ensure it belongs to the user
        Account account = accountRepository.findByIdAndUserId(accountId, userId)
                .orElseThrow(() -> new RuntimeException("Account not found or not authorized"));

        // 2. If they are changing the account number, check if the new one already exists
        if (!account.getAccountNumber().equals(request.getAccountNumber()) &&
                accountRepository.existsByAccountNumber(request.getAccountNumber())) {
            throw new RuntimeException("Account number already exists");
        }

        // 3. Update the allowed fields (We do not update balance here to keep the ledger accurate)
        account.setAccountHolder(request.getAccountHolder());
        account.setNomineeName(request.getNomineeName());
        account.setAccountType(request.getAccountType());
        account.setAccountNumber(request.getAccountNumber());

        return toResponse(accountRepository.save(account));
    }

    // 1. Filter ACTIVE only when fetching
    public List<AccountResponse> getAccountsByUser(Long userId) {
        return accountRepository.findByUserIdAndStatus(userId, AccountStatus.ACTIVE)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<AccountResponse> getAccountsByMethod(Long userId, String method) {
        return accountRepository.findByUserIdAndPaymentMethodAndStatus(userId, method, AccountStatus.ACTIVE)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // 2. Soft delete instead of hard delete
    public void deleteAccount(Long userId, Long accountId) {
        Account account = accountRepository.findByIdAndUserId(accountId, userId)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        account.setStatus(AccountStatus.INACTIVE);
        accountRepository.save(account);
    }
}
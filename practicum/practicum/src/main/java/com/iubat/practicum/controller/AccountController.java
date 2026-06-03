package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.AccountRequest;
import com.iubat.practicum.dto.response.AccountResponse;
import com.iubat.practicum.entity.Account;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.repository.AccountRepository;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.AccountService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;
    private final SecurityUtils  securityUtils;
private final AccountRepository accountRepository;
    @GetMapping
    public ResponseEntity<List<AccountResponse>> getAccounts(
            @RequestParam(required = false) String method) {
        Long userId = securityUtils.getCurrentUserId();
        if (method != null) {
            return ResponseEntity.ok(
                    accountService.getAccountsByMethod(userId, method));
        }
        return ResponseEntity.ok(accountService.getAccountsByUser(userId));
    }

    @PostMapping
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody AccountRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(accountService.createAccount(userId, request));
    }



    @PutMapping("/{id}")
    public ResponseEntity<AccountResponse> updateAccount(
            @PathVariable Long id,
            @Valid @RequestBody AccountRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(accountService.updateAccount(userId, id, request));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAccount(@PathVariable Long id) {
        Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        account.setStatus(AccountStatus.INACTIVE); // ← use enum, not string
        accountRepository.save(account);

        return ResponseEntity.noContent().build();
    }
}
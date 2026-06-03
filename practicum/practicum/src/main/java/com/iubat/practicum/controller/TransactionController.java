package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.TransactionRequest;
import com.iubat.practicum.dto.response.PageResponse;
import com.iubat.practicum.dto.response.TransactionResponse;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;
    private final SecurityUtils      securityUtils;

    @GetMapping
    public ResponseEntity<PageResponse<TransactionResponse>> getTransactions(
            @RequestParam(defaultValue = "ALL") String type,
            @RequestParam(defaultValue = "ALL") String category,
            @RequestParam(defaultValue = "ALL") String month,
            @RequestParam(required = false)     String keyword,
            @RequestParam(defaultValue = "0")   int    page,
            @RequestParam(defaultValue = "13")  int    size) {

        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(transactionService.getTransactions(
                userId, type, category, month, keyword, page, size));
    }

    @PostMapping
    public ResponseEntity<TransactionResponse> createTransaction(
            @Valid @RequestBody TransactionRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                transactionService.createTransaction(userId, request));
    }

    @PostMapping("/transfer")
    public ResponseEntity<TransactionResponse> createTransfer(
            @Valid @RequestBody TransactionRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                transactionService.createTransfer(userId, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {
        Long userId = securityUtils.getCurrentUserId();
        transactionService.deleteTransaction(userId, id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<TransactionResponse> updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(transactionService.updateTransaction(userId, id, request));
    }
}
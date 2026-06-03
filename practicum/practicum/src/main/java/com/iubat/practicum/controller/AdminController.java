package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.RegisterRequest;
import com.iubat.practicum.dto.request.UpdateStatusRequest;
import com.iubat.practicum.dto.response.*;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService  adminService;
    private final SecurityUtils securityUtils;

    // ── Dashboard ────────────────────────────────────────────────
    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboard());
    }

    // ── Users ────────────────────────────────────────────────────
    @GetMapping("/users")
    public ResponseEntity<List<AdminUserResponse>> getAllUsers(
            @RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(adminService.getAllUsers(keyword));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<AdminUserResponse> updateUserStatus(
            @PathVariable Long id,
            @RequestBody UpdateStatusRequest request) {
        boolean active = request.getStatus().equalsIgnoreCase("ACTIVE");
        return ResponseEntity.ok(adminService.updateUserStatus(id, active));
    }

    @PostMapping("/users/create-admin")
    public ResponseEntity<AuthResponse> createAdmin(
            @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(adminService.createAdmin(request));
    }

    // ── Accounts ─────────────────────────────────────────────────
    @GetMapping("/accounts")
    public ResponseEntity<PageResponse<AccountResponse>> getAllAccounts(
            @RequestParam(required = false) String  keyword,
            @RequestParam(defaultValue = "0")  int    page,
            @RequestParam(defaultValue = "15") int    size) {
        return ResponseEntity.ok(
                adminService.getAllAccounts(keyword, page, size));
    }

    @PatchMapping("/accounts/{id}/status")
    public ResponseEntity<AccountResponse> updateAccountStatus(
            @PathVariable Long id,
            @RequestBody UpdateStatusRequest request) {
        return ResponseEntity.ok(
                adminService.updateAccountStatus(
                        id, AccountStatus.valueOf(request.getStatus())));
    }

    // ── Transactions ─────────────────────────────────────────────
    @GetMapping("/transactions")
    public ResponseEntity<PageResponse<TransactionResponse>> getAllTransactions(
            @RequestParam(required = false) String  keyword,
            @RequestParam(defaultValue = "0")  int    page,
            @RequestParam(defaultValue = "15") int    size) {
        return ResponseEntity.ok(
                adminService.getAllTransactions(keyword, page, size));
    }

    // Admin can delete ANY transaction without ownership check
    @DeleteMapping("/transactions/{id}")
    public ResponseEntity<Void> adminDeleteTransaction(
            @PathVariable Long id) {
        adminService.deleteAnyTransaction(id);
        return ResponseEntity.noContent().build();
    }

    // ── SubUsers ─────────────────────────────────────────────────
    @GetMapping("/subusers")
    public ResponseEntity<List<SubUserResponse>> getAllSubUsers() {
        return ResponseEntity.ok(adminService.getAllSubUsers());
    }

    @PatchMapping("/subusers/{id}/status")
    public ResponseEntity<SubUserResponse> updateSubUserStatus(
            @PathVariable Long id,
            @RequestBody UpdateStatusRequest request) {
        return ResponseEntity.ok(
                adminService.updateSubUserStatus(
                        id, AccountStatus.valueOf(request.getStatus())));
    }

    // ── Platform settings ─────────────────────────────────────────
    @GetMapping("/platform/settings")
    public ResponseEntity<Map<String, Object>> getPlatformSettings() {
        return ResponseEntity.ok(adminService.getPlatformSettings());
    }

    @PutMapping("/platform/settings")
    public ResponseEntity<Map<String, Object>> updatePlatformSettings(
            @RequestBody Map<String, Object> settings) {
        return ResponseEntity.ok(
                adminService.updatePlatformSettings(settings));
    }

    // Clear all transactions (requires admin password)
    @PostMapping("/platform/clear-transactions")
    public ResponseEntity<Map<String, String>> clearTransactions(
            @RequestBody Map<String, String> body) {
        Long adminId = securityUtils.getCurrentUserId();
        adminService.clearAllTransactions(body.get("password"), adminId);
        return ResponseEntity.ok(
                Map.of("message", "All transactions cleared successfully"));
    }

    // ── User Report ───────────────────────────────────────────────
    @GetMapping("/users/{id}/report")
    public ResponseEntity<UserReportResponse> getUserReport(
            @PathVariable Long id,
            @RequestParam(defaultValue = "THIS_MONTH") String period,
            @RequestParam(defaultValue = "ALL")        String type) {
        return ResponseEntity.ok(adminService.getUserReport(id, period, type));
    }


    // Reset all platform data (requires admin password)
    @PostMapping("/platform/reset")
    public ResponseEntity<Map<String, String>> resetPlatform(
            @RequestBody Map<String, String> body) {
        Long adminId = securityUtils.getCurrentUserId();
        adminService.resetPlatformData(body.get("password"), adminId);
        return ResponseEntity.ok(
                Map.of("message", "Platform data reset successfully"));
    }
}
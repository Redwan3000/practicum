package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.SubUserRequest;
import com.iubat.practicum.dto.response.SubUserResponse;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.SubUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/subusers")
@RequiredArgsConstructor
public class SubUserController {

    private final SubUserService subUserService;
    private final SecurityUtils  securityUtils;

    @GetMapping
    public ResponseEntity<List<SubUserResponse>> getSubUsers() {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(subUserService.getSubUsers(userId));
    }

    @PostMapping
    public ResponseEntity<SubUserResponse> createSubUser(
            @Valid @RequestBody SubUserRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(subUserService.createSubUser(userId, request));
    }

    @PatchMapping("/{id}/limit")
    public ResponseEntity<SubUserResponse> updateLimit(
            @PathVariable Long id,
            @RequestBody Map<String, BigDecimal> body) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                subUserService.updateLimit(userId, id, body.get("spendingLimit")));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<SubUserResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                subUserService.updateStatus(userId, id,
                        AccountStatus.valueOf(body.get("status"))));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SubUserResponse> updateSubUser(
            @PathVariable Long id,
            @RequestBody SubUserRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                subUserService.updateSubUser(userId, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubUser(@PathVariable Long id) {
        Long userId = securityUtils.getCurrentUserId();
        subUserService.deleteSubUser(userId, id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/accounts")
    public ResponseEntity<SubUserResponse> assignAccounts(
            @PathVariable Long id,
            @RequestBody Map<String, List<Long>> body) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                subUserService.assignAccounts(userId, id, body.get("accountIds")));
    }

}
package com.iubat.practicum.controller;

import com.iubat.practicum.dto.request.ChangePasswordRequest;
import com.iubat.practicum.dto.request.UpdateProfileRequest;
import com.iubat.practicum.dto.response.UserProfileResponse;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService   userService;
    private final SecurityUtils securityUtils;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getProfile() {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(userService.getProfile(userId));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileResponse> updateProfile(
            @RequestBody UpdateProfileRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                userService.updateProfile(userId, request));
    }

    @PutMapping("/password")
    public ResponseEntity<Map<String, String>> changePassword(
            @Valid @RequestBody ChangePasswordRequest request) {
        Long userId = securityUtils.getCurrentUserId();
        userService.changePassword(userId, request);
        return ResponseEntity.ok(
                Map.of("message", "Password changed successfully"));
    }
}
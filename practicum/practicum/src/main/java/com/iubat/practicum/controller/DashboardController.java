package com.iubat.practicum.controller;

import com.iubat.practicum.dto.response.DashboardResponse;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final SecurityUtils    securityUtils;

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard() {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(dashboardService.getDashboard(userId));
    }
}
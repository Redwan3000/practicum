package com.iubat.practicum.controller;

import com.iubat.practicum.dto.response.FullReportResponse;
import com.iubat.practicum.dto.response.ReportResponse;
import com.iubat.practicum.security.SecurityUtils;
import com.iubat.practicum.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;
    private final SecurityUtils securityUtils;

    // existing endpoint — kept for compatibility
    @GetMapping
    public ResponseEntity<ReportResponse> getReport(
            @RequestParam(defaultValue = "ALL") String month,
            @RequestParam(defaultValue = "ALL") String type,
            @RequestParam(defaultValue = "ALL") String category,
            @RequestParam(defaultValue = "ALL") String memberId) {
        Long userId = securityUtils.getCurrentUserId();
        return ResponseEntity.ok(
                reportService.getReport(userId, month, type, category, memberId));
    }

    // new full report endpoint
    @GetMapping("/full")
    public ResponseEntity<FullReportResponse> getFullReport(
            @RequestParam(required = false)          Long   targetUserId,
            @RequestParam(defaultValue = "THIS_MONTH") String period,
            @RequestParam(defaultValue = "ALL")        String type) {
        Long requesterId = securityUtils.getCurrentUserId();
        Long target = (targetUserId != null) ? targetUserId : requesterId;
        return ResponseEntity.ok(
                reportService.getFullReport(requesterId, target, period, type));
    }
}
package com.iubat.practicum.dto.response;

import com.iubat.practicum.enums.AccountStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class SubUserResponse {
    private Long          id;
    private Long          parentUserId;
    private Long          linkedUserId;    // the subuser's login User ID
    private String        linkedUsername;  // the subuser's login username
    private String        name;
    private String        email;
    private String        phone;
    private String        relation;
    private BigDecimal    spendingLimit;
    private BigDecimal    totalSpent;
    private List<Long>    assignedAccountIds;
    private AccountStatus status;
    private LocalDateTime createdAt;
}
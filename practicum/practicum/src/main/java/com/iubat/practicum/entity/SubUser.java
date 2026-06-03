package com.iubat.practicum.entity;

import com.iubat.practicum.enums.AccountStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "sub_users")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class SubUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_user_id", nullable = false)
    private User parentUser;

    // The subuser's own login user account
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private String name;

    private String email;
    private String phone;
    private String relation;

    @Column(precision = 15, scale = 2)
    private BigDecimal spendingLimit;   // null = no limit

    // Account IDs assigned by main user
    @ElementCollection
    @CollectionTable(name = "subuser_assigned_accounts",
            joinColumns = @JoinColumn(name = "sub_user_id"))
    @Column(name = "account_id")
    @Builder.Default
    private List<Long> assignedAccountIds = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private AccountStatus status = AccountStatus.ACTIVE;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
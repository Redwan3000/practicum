package com.iubat.practicum.entity.ref;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ref_account_statuses")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccountStatusRef {

    @Id
    @Column(length = 30)
    private String code;

    @Column(nullable = false)
    private String displayName;

    private Boolean isActive;

    @Column(length = 200)
    private String description;
}
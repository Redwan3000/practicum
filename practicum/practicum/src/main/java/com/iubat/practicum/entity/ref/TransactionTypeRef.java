package com.iubat.practicum.entity.ref;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ref_transaction_types")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionTypeRef {

    @Id
    @Column(length = 30)
    private String code;

    @Column(nullable = false)
    private String displayName;

    @Column(length = 200)
    private String description;

    private Boolean affectsBalance;
}
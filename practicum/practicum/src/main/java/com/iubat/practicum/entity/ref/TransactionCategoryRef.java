package com.iubat.practicum.entity.ref;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ref_transaction_categories")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionCategoryRef {

    @Id
    @Column(length = 30)
    private String code;

    @Column(nullable = false)
    private String displayName;

    private String icon;

    @Column(length = 200)
    private String description;
}
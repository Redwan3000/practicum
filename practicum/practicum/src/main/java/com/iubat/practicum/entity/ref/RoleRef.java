package com.iubat.practicum.entity.ref;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ref_roles")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoleRef {

    @Id
    @Column(length = 30)
    private String code;         // "MAIN_USER"

    @Column(nullable = false)
    private String displayName;  // "Main User"

    @Column(length = 200)
    private String description;
}
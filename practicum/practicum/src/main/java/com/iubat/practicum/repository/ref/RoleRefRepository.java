package com.iubat.practicum.repository.ref;

import com.iubat.practicum.entity.ref.RoleRef;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoleRefRepository
        extends JpaRepository<RoleRef, String> {}
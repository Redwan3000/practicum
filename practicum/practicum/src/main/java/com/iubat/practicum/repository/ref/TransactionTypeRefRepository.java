package com.iubat.practicum.repository.ref;

import com.iubat.practicum.entity.ref.TransactionTypeRef;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionTypeRefRepository
        extends JpaRepository<TransactionTypeRef, String> {}
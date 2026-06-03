package com.iubat.practicum.repository.ref;

import com.iubat.practicum.entity.ref.TransactionCategoryRef;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionCategoryRefRepository
        extends JpaRepository<TransactionCategoryRef, String> {}
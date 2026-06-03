package com.iubat.practicum.repository.ref;

import com.iubat.practicum.entity.ref.AccountStatusRef;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccountStatusRefRepository
        extends JpaRepository<AccountStatusRef, String> {}
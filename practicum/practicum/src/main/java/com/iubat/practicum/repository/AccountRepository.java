package com.iubat.practicum.repository;

import com.iubat.practicum.entity.Account;
import com.iubat.practicum.enums.AccountStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    List<Account> findByUserId(Long userId);

    List<Account> findByUserIdAndPaymentMethod(Long userId, String paymentMethod);
//
//    List<Account> findByUserIdAndStatus(Long userId, AccountStatus status);

    List<Account> findByStatusIn(List<AccountStatus> statuses);

    Optional<Account> findByIdAndUserId(Long id, Long userId);

    boolean existsByAccountNumber(String accountNumber);

    int countByUserId(Long userId);

    long countByStatusIn(List<AccountStatus> statuses);

    @Query("""
        SELECT a FROM Account a
        WHERE LOWER(a.providerName)  LIKE LOWER(CONCAT('%',:kw,'%'))
        OR    LOWER(a.accountNumber) LIKE LOWER(CONCAT('%',:kw,'%'))
        OR    LOWER(a.accountHolder) LIKE LOWER(CONCAT('%',:kw,'%'))
    """)
    Page<Account> findByKeyword(
            @Param("kw") String keyword,
            Pageable pageable
    );


    List<Account> findByUserIdAndStatus(Long userId, AccountStatus status);

    List<Account> findByUserIdAndPaymentMethodAndStatus(Long userId, String method, AccountStatus status);
}
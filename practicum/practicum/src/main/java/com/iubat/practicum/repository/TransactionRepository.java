package com.iubat.practicum.repository;

import com.iubat.practicum.entity.Transaction;
import com.iubat.practicum.enums.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    Page<Transaction> findByUserId(Long userId, Pageable pageable);

    List<Transaction> findByUserId(Long userId);

    List<Transaction> findByUserIdIn(List<Long> userIds);

    // Simplified query — no keyword/category filtering in SQL
    // those are handled in Java in the service layer
// Simplified query - no keyword/category filtering in SQL
    // those are handled in Java in the service layer
    @Query("""
        SELECT t FROM Transaction t
        WHERE t.user.id IN :userIds
        AND (:type IS NULL OR t.transactionType = :type)
        AND (CAST(:startDate AS date) IS NULL OR t.date >= :startDate)
        AND (CAST(:endDate AS date) IS NULL OR t.date <= :endDate)
        ORDER BY t.createdAt DESC
    """)
    List<Transaction> findByFilters(
            @Param("userIds")   List<Long>       userIds,
            @Param("type")      TransactionType  type,
            @Param("startDate") LocalDate        startDate,
            @Param("endDate")   LocalDate        endDate
    );

    @Query("""
        SELECT COALESCE(SUM(t.amount), 0)
        FROM Transaction t
        WHERE t.user.id = :userId
        AND t.transactionType = :type
        AND t.date >= :startDate
        AND t.date <= :endDate
    """)
    BigDecimal sumByUserIdAndTypeAndDateBetween(
            @Param("userId")    Long            userId,
            @Param("type")      TransactionType type,
            @Param("startDate") LocalDate       startDate,
            @Param("endDate")   LocalDate       endDate
    );

    @Query("""
        SELECT COALESCE(SUM(t.amount), 0)
        FROM Transaction t
        WHERE t.transactionType = :type
        AND t.date >= :startDate
        AND t.date <= :endDate
    """)
    BigDecimal sumAllByTypeAndDateBetween(
            @Param("type")      TransactionType type,
            @Param("startDate") LocalDate       startDate,
            @Param("endDate")   LocalDate       endDate
    );

    @Query("""
        SELECT COALESCE(SUM(t.amount), 0)
        FROM Transaction t
        WHERE t.user.id = :userId
        AND t.transactionType = 'EXPENSE'
    """)
    BigDecimal sumAllExpensesByUserId(@Param("userId") Long userId);
}
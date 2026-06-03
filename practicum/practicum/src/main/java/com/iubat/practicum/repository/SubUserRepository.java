package com.iubat.practicum.repository;

import com.iubat.practicum.entity.SubUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubUserRepository extends JpaRepository<SubUser, Long> {


    List<SubUser>findByParentUserId( Long parentUserId);
    List<SubUser> findByParentUserIdOrderByIdAsc(Long parentUserId);



    Optional<SubUser> findByIdAndParentUserId(Long id, Long parentUserId);

    Optional<SubUser> findByUserId(Long userId);

}
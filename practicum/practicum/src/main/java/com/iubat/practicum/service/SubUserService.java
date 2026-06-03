package com.iubat.practicum.service;

import com.iubat.practicum.dto.request.SubUserRequest;
import com.iubat.practicum.dto.response.SubUserResponse;
import com.iubat.practicum.entity.SubUser;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.AccountStatus;
import com.iubat.practicum.enums.Role;
import com.iubat.practicum.repository.SubUserRepository;
import com.iubat.practicum.repository.TransactionRepository;
import com.iubat.practicum.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubUserService {

    private final SubUserRepository     subUserRepository;
    private final UserRepository        userRepository;
    private final TransactionRepository transactionRepository;
    private final PasswordEncoder       passwordEncoder;

    public List<SubUserResponse> getSubUsers(Long parentUserId) {
        return subUserRepository.findByParentUserId(parentUserId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public SubUserResponse createSubUser(Long parentUserId,
                                         SubUserRequest request) {

        User parent = userRepository.findById(parentUserId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Create login account for subuser if credentials provided
        User subUserAccount = null;
        if (request.getUsername() != null &&
                request.getPassword() != null) {

            if (userRepository.existsByUsername(request.getUsername())) {
                throw new RuntimeException("Username already taken");
            }

            String[] nameParts = request.getName().split(" ", 2);
            subUserAccount = User.builder()
                    .firstName(nameParts[0])
                    .lastName(nameParts.length > 1 ? nameParts[1] : "")
                    .username(request.getUsername())
                    .email(request.getEmail())
                    .phone(request.getPhone())
                    .password(passwordEncoder.encode(request.getPassword()))
                    .role(Role.SUBUSER)
                    .active(true)
                    .build();

            subUserAccount = userRepository.save(subUserAccount);
        }

        SubUser subUser = SubUser.builder()
                .parentUser(parent)
                .user(subUserAccount)
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .relation(request.getRelation())
                .spendingLimit(request.getSpendingLimit())
                .assignedAccountIds(
                        request.getAssignedAccountIds() != null
                                ? request.getAssignedAccountIds()
                                : List.of()
                )
                .status(AccountStatus.ACTIVE)
                .build();

        return toResponse(subUserRepository.save(subUser));
    }

    public SubUserResponse updateLimit(Long parentUserId,
                                       Long subUserId,
                                       BigDecimal limit) {
        SubUser subUser = subUserRepository
                .findByIdAndParentUserId(subUserId, parentUserId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        subUser.setSpendingLimit(limit);
        return toResponse(subUserRepository.save(subUser));
    }

    public SubUserResponse updateStatus(Long parentUserId,
                                        Long subUserId,
                                        AccountStatus status) {
        SubUser subUser = subUserRepository
                .findByIdAndParentUserId(subUserId, parentUserId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        subUser.setStatus(status);
        return toResponse(subUserRepository.save(subUser));
    }

    public SubUserResponse assignAccounts(Long parentUserId,
                                          Long subUserId,
                                          List<Long> accountIds) {
        SubUser subUser = subUserRepository
                .findByIdAndParentUserId(subUserId, parentUserId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        subUser.setAssignedAccountIds(accountIds);
        return toResponse(subUserRepository.save(subUser));
    }

    public void deleteSubUser(Long parentUserId, Long subUserId) {
        SubUser subUser = subUserRepository
                .findByIdAndParentUserId(subUserId, parentUserId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        subUserRepository.delete(subUser);
    }


    public SubUserResponse toResponse(SubUser su) {
        BigDecimal totalSpent = BigDecimal.ZERO;
        if (su.getUser() != null) {
            totalSpent = transactionRepository
                    .findByUserId(su.getUser().getId())
                    .stream()
                    .filter(t -> t.getTransactionType().name().equals("EXPENSE"))
                    .map(t -> t.getAmount())
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
        }

        return SubUserResponse.builder()
                .id(su.getId())
                .parentUserId(su.getParentUser().getId())
                .linkedUserId(su.getUser() != null
                        ? su.getUser().getId() : null)
                .linkedUsername(su.getUser() != null
                        ? su.getUser().getUsername() : null)
                .name(su.getName())
                .email(su.getEmail())
                .phone(su.getPhone())
                .relation(su.getRelation())
                .spendingLimit(su.getSpendingLimit())
                .totalSpent(totalSpent)
                .assignedAccountIds(su.getAssignedAccountIds())
                .status(su.getStatus())
                .createdAt(su.getCreatedAt())
                .build();
    }


    public SubUserResponse updateSubUser(Long parentUserId,
                                         Long subUserId,
                                         SubUserRequest request) {
        SubUser subUser = subUserRepository
                .findByIdAndParentUserId(subUserId, parentUserId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        if (request.getName()     != null) subUser.setName(request.getName());
        if (request.getEmail()    != null) subUser.setEmail(request.getEmail());
        if (request.getPhone()    != null) subUser.setPhone(request.getPhone());
        if (request.getRelation() != null) subUser.setRelation(request.getRelation());

        return toResponse(subUserRepository.save(subUser));
    }

}
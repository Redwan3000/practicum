//package com.iubat.practicum.config;
//
//import com.iubat.practicum.entity.User;
//import com.iubat.practicum.enums.Role;
//import com.iubat.practicum.repository.UserRepository;
//import lombok.RequiredArgsConstructor;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.boot.ApplicationArguments;
//import org.springframework.boot.ApplicationRunner;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Component;
//
//@Slf4j
//@Component
//@RequiredArgsConstructor
//public class DataInitializer implements ApplicationRunner {
//
//    private final UserRepository  userRepository;
//    private final PasswordEncoder passwordEncoder;
//
//    @Override
//    public void run(ApplicationArguments args) {
//        createAdminIfNotExists();
//    }
//
//    private void createAdminIfNotExists() {
//        if (!userRepository.existsByUsername("admin")) {
//            User admin = User.builder()
//                    .firstName("Admin")
//                    .lastName("Haltrack")
//                    .username("admin")
//                    .email("admin@haltrack.com")
//                    .phone("01700000000")
//                    .password(passwordEncoder.encode("admin123"))
//                    .role(Role.ADMIN)
//                    .active(true)
//                    .build();
//            userRepository.save(admin);
//            log.info("✅ Admin user created — username: admin / password: admin123");
//        }
//    }
//}


package com.iubat.practicum.config;

import com.iubat.practicum.entity.User;
import com.iubat.practicum.entity.ref.*;
import com.iubat.practicum.enums.Role;
import com.iubat.practicum.repository.UserRepository;
import com.iubat.practicum.repository.ref.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {

    private final UserRepository                 userRepository;
    private final PasswordEncoder                passwordEncoder;
    private final RoleRefRepository              roleRefRepository;
    private final TransactionTypeRefRepository   txTypeRefRepository;
    private final TransactionCategoryRefRepository txCatRefRepository;
    private final AccountStatusRefRepository     acctStatusRefRepository;

    @Override
    public void run(ApplicationArguments args) {
        seedRoles();
        seedTransactionTypes();
        seedTransactionCategories();
        seedAccountStatuses();
        createAdminIfNotExists();
    }

    // ── ref_roles ────────────────────────────────────────────────
    private void seedRoles() {
        if (roleRefRepository.count() > 0) return;
        roleRefRepository.saveAll(List.of(
                RoleRef.builder()
                        .code("MAIN_USER")
                        .displayName("Main User")
                        .description("Primary account holder who manages family finances")
                        .build(),
                RoleRef.builder()
                        .code("SUBUSER")
                        .displayName("Sub User")
                        .description("Family member with limited access under a main user")
                        .build(),
                RoleRef.builder()
                        .code("ADMIN")
                        .displayName("Administrator")
                        .description("Platform administrator with full access")
                        .build()
        ));
        log.info("✅ ref_roles seeded ({} records)", roleRefRepository.count());
    }

    // ── ref_transaction_types ────────────────────────────────────
    private void seedTransactionTypes() {
        if (txTypeRefRepository.count() > 0) return;
        txTypeRefRepository.saveAll(List.of(
                TransactionTypeRef.builder()
                        .code("INCOME")
                        .displayName("Income")
                        .description("Money received — increases account balance")
                        .affectsBalance(true)
                        .build(),
                TransactionTypeRef.builder()
                        .code("EXPENSE")
                        .displayName("Expense")
                        .description("Money spent — decreases account balance")
                        .affectsBalance(true)
                        .build(),
                TransactionTypeRef.builder()
                        .code("TRANSFER")
                        .displayName("Transfer")
                        .description("Money moved between own accounts — no net change")
                        .affectsBalance(false)
                        .build()
        ));
        log.info("✅ ref_transaction_types seeded");
    }

    // ── ref_transaction_categories ───────────────────────────────
    private void seedTransactionCategories() {
        if (txCatRefRepository.count() > 0) return;
        txCatRefRepository.saveAll(List.of(
                TransactionCategoryRef.builder()
                        .code("FOOD")
                        .displayName("Food & Dining")
                        .icon("🍔")
                        .description("Restaurants, takeout, food delivery")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("GROCERY")
                        .displayName("Grocery")
                        .icon("🛒")
                        .description("Supermarket, daily essentials, wet market")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("CLOTHING")
                        .displayName("Clothing")
                        .icon("👕")
                        .description("Clothes, shoes, accessories, fashion")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("TRANSPORT")
                        .displayName("Transport")
                        .icon("🚌")
                        .description("Bus, CNG, ride-share, fuel")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("UTILITIES")
                        .displayName("Utilities")
                        .icon("💡")
                        .description("Electricity, gas, water, internet, phone bills")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("HEALTH")
                        .displayName("Health")
                        .icon("🏥")
                        .description("Doctor, medicine, hospital, health insurance")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("EDUCATION")
                        .displayName("Education")
                        .icon("📚")
                        .description("Tuition, books, courses, school supplies")
                        .build(),
                TransactionCategoryRef.builder()
                        .code("OTHER")
                        .displayName("Other")
                        .icon("📦")
                        .description("Miscellaneous expenses not in other categories")
                        .build()
        ));
        log.info("✅ ref_transaction_categories seeded");
    }

    // ── ref_account_statuses ─────────────────────────────────────
    private void seedAccountStatuses() {
        if (acctStatusRefRepository.count() > 0) return;
        acctStatusRefRepository.saveAll(List.of(
                AccountStatusRef.builder()
                        .code("ACTIVE")
                        .displayName("Active")
                        .isActive(true)
                        .description("Account is fully operational")
                        .build(),
                AccountStatusRef.builder()
                        .code("INACTIVE")
                        .displayName("Inactive")
                        .isActive(false)
                        .description("Account is inactive but data is retained")
                        .build(),
                AccountStatusRef.builder()
                        .code("SUSPENDED")
                        .displayName("Suspended")
                        .isActive(false)
                        .description("Account suspended by admin — no transactions allowed")
                        .build(),
                AccountStatusRef.builder()
                        .code("PENDING")
                        .displayName("Pending Verification")
                        .isActive(false)
                        .description("Account awaiting verification before activation")
                        .build()
        ));
        log.info("✅ ref_account_statuses seeded");
    }

    // ── admin user ───────────────────────────────────────────────
    private void createAdminIfNotExists() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .firstName("Admin")
                    .lastName("Haltrack")
                    .username("admin")
                    .email("admin@haltrack.com")
                    .phone("01700000000")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .active(true)
                    .build();
            userRepository.save(admin);
            log.info("✅ Admin created — username: admin / password: admin123");
        }
    }
}
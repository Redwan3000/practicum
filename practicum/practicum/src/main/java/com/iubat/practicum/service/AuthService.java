package com.iubat.practicum.service;

import com.iubat.practicum.dto.request.LoginRequest;
import com.iubat.practicum.dto.request.RegisterRequest;
import com.iubat.practicum.dto.response.AuthResponse;
import com.iubat.practicum.entity.User;
import com.iubat.practicum.enums.Role;
import com.iubat.practicum.repository.UserRepository;
import com.iubat.practicum.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository        userRepository;
    private final PasswordEncoder       passwordEncoder;
    private final JwtService            jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService    userDetailsService;

    // ── Register ─────────────────────────────────────────────────
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .username(request.getUsername())
                .email(request.getEmail())
                .phone(request.getPhone())
                .dob(request.getDob())
                .gender(request.getGender())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.MAIN_USER)   // default role on register
                .build();

        User saved = userRepository.save(user);

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(saved.getUsername());

        String token = jwtService.generateToken(
                userDetails,
                saved.getId(),
                saved.getRole().name()
        );

        return AuthResponse.builder()
                .token(token)
                .userId(saved.getId())
                .username(saved.getUsername())
                .fullName(saved.getFirstName() + " " + saved.getLastName())
                .role(saved.getRole())
                .message("Registration successful")
                .build();
    }

    // ── Login ─────────────────────────────────────────────────────
    public AuthResponse login(LoginRequest request) {

        // Throws BadCredentialsException if wrong
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(user.getUsername());

        String token = jwtService.generateToken(
                userDetails,
                user.getId(),
                user.getRole().name()
        );

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .username(user.getUsername())
                .fullName(user.getFirstName() + " " + user.getLastName())
                .role(user.getRole())
                .message("Login successful")
                .build();
    }
}
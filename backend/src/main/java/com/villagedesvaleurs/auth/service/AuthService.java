package com.villagedesvaleurs.auth.service;

import com.villagedesvaleurs.auth.dto.*;
import com.villagedesvaleurs.common.exception.BadRequestException;
import com.villagedesvaleurs.common.exception.ConflictException;
import com.villagedesvaleurs.common.exception.ResourceNotFoundException;
import com.villagedesvaleurs.common.exception.UnauthorizedException;
import com.villagedesvaleurs.config.JwtConfig;
import com.villagedesvaleurs.notification.email.EmailService;
import com.villagedesvaleurs.user.entity.User;
import com.villagedesvaleurs.user.enums.Language;
import com.villagedesvaleurs.user.enums.UserRole;
import com.villagedesvaleurs.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private static final String REFRESH_TOKEN_PREFIX = "refresh:";
    private static final String EMAIL_VERIFY_PREFIX = "email-verify:";
    private static final String PASSWORD_RESET_PREFIX = "password-reset:";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final RedisTemplate<String, Object> redisTemplate;
    private final EmailService emailService;
    private final JwtConfig jwtConfig;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail().toLowerCase())) {
            throw new ConflictException("An account with this email already exists.");
        }

        User user = User.builder()
                .email(request.getEmail().toLowerCase())
                .password(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role(UserRole.CUSTOMER)
                .language(request.getLanguage() != null ? request.getLanguage() : Language.FR)
                .membershipNumber(generateMembershipNumber())
                .memberSince(LocalDate.now(ZoneOffset.UTC))
                .isActive(true)
                .isEmailVerified(false)
                .build();

        user = userRepository.save(user);

        // Send email verification
        sendEmailVerification(user);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);
        storeRefreshToken(refreshToken, user.getId().toString());

        log.info("New customer registered: {}", user.getEmail());

        return buildAuthResponse(user, accessToken);
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail().toLowerCase(),
                        request.getPassword()));

        User user = userRepository.findByEmail(request.getEmail().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        if (!user.isEmailVerified()) {
            // Resend verification email and inform user
            sendEmailVerification(user);
            throw new UnauthorizedException(
                    "Email not verified. A new verification email has been sent to " + user.getEmail());
        }

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);
        storeRefreshToken(refreshToken, user.getId().toString());

        log.info("User logged in: {}", user.getEmail());
        return buildAuthResponse(user, accessToken);
    }

    public AuthResponse refreshToken(String refreshToken) {
        String userId = (String) redisTemplate.opsForValue()
                .get(REFRESH_TOKEN_PREFIX + refreshToken);

        if (userId == null) {
            throw new UnauthorizedException("Invalid or expired refresh token.");
        }

        User user = userRepository.findById(UUID.fromString(userId))
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        String newAccessToken = jwtService.generateAccessToken(user);
        String newRefreshToken = jwtService.generateRefreshToken(user);

        // Rotate refresh token
        redisTemplate.delete(REFRESH_TOKEN_PREFIX + refreshToken);
        storeRefreshToken(newRefreshToken, user.getId().toString());

        return buildAuthResponse(user, newAccessToken);
    }

    public void logout(String refreshToken) {
        if (refreshToken != null) {
            redisTemplate.delete(REFRESH_TOKEN_PREFIX + refreshToken);
        }
    }

    public void forgotPassword(ForgotPasswordRequest request) {
        // Always return success to prevent email enumeration
        userRepository.findByEmail(request.getEmail().toLowerCase())
                .ifPresent(user -> {
                    String token = UUID.randomUUID().toString();
                    redisTemplate.opsForValue().set(
                            PASSWORD_RESET_PREFIX + token,
                            user.getId().toString(),
                            1, TimeUnit.HOURS);
                    emailService.sendPasswordReset(user, token);
                    log.info("Password reset email sent to: {}", user.getEmail());
                });
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        String userId = (String) redisTemplate.opsForValue()
                .get(PASSWORD_RESET_PREFIX + request.getToken());

        if (userId == null) {
            throw new BadRequestException("Invalid or expired reset token.");
        }

        User user = userRepository.findById(UUID.fromString(userId))
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        // Invalidate the token
        redisTemplate.delete(PASSWORD_RESET_PREFIX + request.getToken());

        log.info("Password reset for user: {}", user.getEmail());
    }

    @Transactional
    public void verifyEmail(String token) {
        String userId = (String) redisTemplate.opsForValue()
                .get(EMAIL_VERIFY_PREFIX + token);

        if (userId == null) {
            throw new BadRequestException("Invalid or expired verification token.");
        }

        User user = userRepository.findById(UUID.fromString(userId))
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (user.isEmailVerified()) {
            throw new BadRequestException("Email is already verified.");
        }

        user.setEmailVerified(true);
        userRepository.save(user);

        redisTemplate.delete(EMAIL_VERIFY_PREFIX + token);

        // Send welcome email
        emailService.sendWelcome(user);

        log.info("Email verified for user: {}", user.getEmail());
    }

    // ─── Private helpers ──────────────────────────────────────────────────────

    private void sendEmailVerification(User user) {
        String token = UUID.randomUUID().toString();
        redisTemplate.opsForValue().set(
                EMAIL_VERIFY_PREFIX + token,
                user.getId().toString(),
                24, TimeUnit.HOURS);
        emailService.sendEmailVerification(user, token);
    }

    private void storeRefreshToken(String refreshToken, String userId) {
        long expirySeconds = jwtConfig.getRefreshTokenExpiryMs() / 1000;
        redisTemplate.opsForValue().set(
                REFRESH_TOKEN_PREFIX + refreshToken,
                userId,
                expirySeconds, TimeUnit.SECONDS);
    }

    private String generateMembershipNumber() {
        long count = userRepository.count() + 1;
        return String.format("SAV-%06d", count);
    }

    private AuthResponse buildAuthResponse(User user, String accessToken) {
        return AuthResponse.builder()
                .accessToken(accessToken)
                .tokenType("Bearer")
                .userId(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole())
                .language(user.getLanguage())
                .membershipNumber(user.getMembershipNumber())
                .emailVerified(user.isEmailVerified())
                .build();
    }
}

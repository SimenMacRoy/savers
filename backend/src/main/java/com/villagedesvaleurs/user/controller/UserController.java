package com.villagedesvaleurs.user.controller;

import com.villagedesvaleurs.common.dto.ApiResponse;
import com.villagedesvaleurs.common.dto.PagedResponse;
import com.villagedesvaleurs.user.dto.AddressDTO;
import com.villagedesvaleurs.user.dto.UserDTO;
import com.villagedesvaleurs.user.dto.UserProfileUpdateRequest;
import com.villagedesvaleurs.user.entity.User;
import com.villagedesvaleurs.user.enums.UserRole;
import com.villagedesvaleurs.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@Tag(name = "Users", description = "User profile and address management")
public class UserController {

    private final UserService userService;

    // ─── Customer endpoints ───────────────────────────────────────────────────

    @GetMapping("/api/users/me")
    @Operation(summary = "Get current user profile")
    public ResponseEntity<ApiResponse<UserDTO>> getProfile(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(ApiResponse.success(userService.getProfile(user.getId())));
    }

    @PutMapping("/api/users/me")
    @Operation(summary = "Update current user profile")
    public ResponseEntity<ApiResponse<UserDTO>> updateProfile(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody UserProfileUpdateRequest request) {
        return ResponseEntity.ok(ApiResponse.success(userService.updateProfile(user.getId(), request)));
    }

    @GetMapping("/api/users/me/addresses")
    @Operation(summary = "Get current user's saved addresses")
    public ResponseEntity<ApiResponse<List<AddressDTO>>> getAddresses(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(ApiResponse.success(userService.getAddresses(user.getId())));
    }

    @PostMapping("/api/users/me/addresses")
    @Operation(summary = "Add a new address")
    public ResponseEntity<ApiResponse<AddressDTO>> addAddress(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody AddressDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(userService.addAddress(user.getId(), dto)));
    }

    @DeleteMapping("/api/users/me/addresses/{addressId}")
    @Operation(summary = "Delete a saved address")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(
            @AuthenticationPrincipal User user,
            @PathVariable UUID addressId) {
        userService.deleteAddress(user.getId(), addressId);
        return ResponseEntity.ok(ApiResponse.success("Address deleted.", null));
    }

    // ─── Admin endpoints ──────────────────────────────────────────────────────

    @GetMapping("/api/admin/users")
    @PreAuthorize("hasAnyRole('MANAGER', 'ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "List all users with filters (Admin)")
    public ResponseEntity<ApiResponse<PagedResponse<UserDTO>>> getAllUsers(
            @RequestParam(required = false) String email,
            @RequestParam(required = false) UserRole role,
            @RequestParam(required = false) Boolean isActive,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        PagedResponse<UserDTO> response = userService.getAllUsers(
                email, role, isActive,
                PageRequest.of(page, size, Sort.by("createdAt").descending()));
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/api/admin/users/{userId}/role")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Update user role (Admin)")
    public ResponseEntity<ApiResponse<UserDTO>> updateRole(
            @PathVariable UUID userId,
            @RequestParam UserRole role) {
        return ResponseEntity.ok(ApiResponse.success(userService.updateUserRole(userId, role)));
    }

    @DeleteMapping("/api/admin/users/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Deactivate user account (soft delete)")
    public ResponseEntity<ApiResponse<Void>> deactivateUser(@PathVariable UUID userId) {
        userService.deactivateUser(userId);
        return ResponseEntity.ok(ApiResponse.success("User deactivated.", null));
    }
}

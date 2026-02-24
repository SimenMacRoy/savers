package com.villagedesvaleurs.auth.dto;

import com.villagedesvaleurs.user.enums.Language;
import com.villagedesvaleurs.user.enums.UserRole;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class AuthResponse {

    private String accessToken;

    // Refresh token is set via HttpOnly cookie; this field is used for initial login response only
    private String tokenType = "Bearer";

    private UUID userId;
    private String email;
    private String firstName;
    private String lastName;
    private UserRole role;
    private Language language;
    private String membershipNumber;
    private boolean emailVerified;
}

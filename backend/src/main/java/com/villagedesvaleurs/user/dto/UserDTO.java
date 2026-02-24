package com.villagedesvaleurs.user.dto;

import com.villagedesvaleurs.user.enums.Language;
import com.villagedesvaleurs.user.enums.UserRole;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class UserDTO {

    private UUID id;
    private String email;
    private String firstName;
    private String lastName;
    private UserRole role;
    private Language language;
    private String membershipNumber;
    private LocalDate memberSince;
    private boolean active;
    private boolean emailVerified;
    private Integer loyaltyPoints;
    private Instant createdAt;
    private Instant updatedAt;
}

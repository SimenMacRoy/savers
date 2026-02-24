package com.villagedesvaleurs.employee.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class EmployeeDTO {
    private UUID id;
    private UUID userId;
    private String matricule;
    private UUID storeId;
    private String department;
    private LocalDate hiredAt;
    private boolean active;
    // Denormalized from User for convenience
    private String firstName;
    private String lastName;
    private String email;
}

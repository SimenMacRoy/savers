package com.villagedesvaleurs.employee.entity;

import com.villagedesvaleurs.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "employees", indexes = {
        @Index(name = "idx_employees_user_id", columnList = "user_id"),
        @Index(name = "idx_employees_matricule", columnList = "matricule")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Employee extends BaseEntity {

    @Column(name = "user_id", nullable = false)
    private UUID userId;

    @Column(name = "matricule", nullable = false, unique = true, length = 50)
    private String matricule;

    @Column(name = "store_id")
    private UUID storeId;

    @Column(name = "department", length = 100)
    private String department;

    @Column(name = "hired_at", nullable = false)
    private LocalDate hiredAt;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private boolean isActive = true;
}

package com.villagedesvaleurs.employee.service;

import com.villagedesvaleurs.common.dto.PagedResponse;
import com.villagedesvaleurs.common.exception.ConflictException;
import com.villagedesvaleurs.common.exception.ResourceNotFoundException;
import com.villagedesvaleurs.employee.dto.CreateEmployeeRequest;
import com.villagedesvaleurs.employee.dto.EmployeeDTO;
import com.villagedesvaleurs.employee.entity.Employee;
import com.villagedesvaleurs.employee.repository.EmployeeRepository;
import com.villagedesvaleurs.user.entity.User;
import com.villagedesvaleurs.user.enums.UserRole;
import com.villagedesvaleurs.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public EmployeeDTO createEmployee(CreateEmployeeRequest request) {
        if (userRepository.existsByEmail(request.getEmail().toLowerCase())) {
            throw new ConflictException("An account with this email already exists.");
        }

        // Create user account for the employee
        User user = User.builder()
                .email(request.getEmail().toLowerCase())
                .password(passwordEncoder.encode(request.getTemporaryPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role(UserRole.EMPLOYEE)
                .isEmailVerified(true) // Admin-created accounts skip verification
                .memberSince(LocalDate.now(ZoneOffset.UTC))
                .membershipNumber(generateMembershipNumber())
                .build();

        user = userRepository.save(user);

        String matricule = generateMatricule();
        Employee employee = Employee.builder()
                .userId(user.getId())
                .matricule(matricule)
                .storeId(request.getStoreId())
                .department(request.getDepartment())
                .hiredAt(request.getHiredAt())
                .isActive(true)
                .build();

        employee = employeeRepository.save(employee);
        return toDTO(employee, user);
    }

    public PagedResponse<EmployeeDTO> getAllEmployees(Pageable pageable) {
        Page<EmployeeDTO> page = employeeRepository.findAll(pageable).map(emp -> {
            User user = userRepository.findById(emp.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", emp.getUserId()));
            return toDTO(emp, user);
        });
        return PagedResponse.of(page);
    }

    public EmployeeDTO getEmployee(UUID id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
        User user = userRepository.findById(employee.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", employee.getUserId()));
        return toDTO(employee, user);
    }

    @Transactional
    public void deactivateEmployee(UUID id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
        employee.setActive(false);
        employeeRepository.save(employee);

        User user = userRepository.findById(employee.getUserId()).orElseThrow();
        user.setActive(false);
        userRepository.save(user);
    }

    // ─── Private helpers ──────────────────────────────────────────────────────

    private String generateMatricule() {
        long count = employeeRepository.count() + 1;
        String candidate = String.format("EMP-%04d", count);
        while (employeeRepository.existsByMatricule(candidate)) {
            count++;
            candidate = String.format("EMP-%04d", count);
        }
        return candidate;
    }

    private String generateMembershipNumber() {
        long count = userRepository.count() + 1;
        return String.format("SAV-%06d", count);
    }

    private EmployeeDTO toDTO(Employee employee, User user) {
        EmployeeDTO dto = new EmployeeDTO();
        dto.setId(employee.getId());
        dto.setUserId(employee.getUserId());
        dto.setMatricule(employee.getMatricule());
        dto.setStoreId(employee.getStoreId());
        dto.setDepartment(employee.getDepartment());
        dto.setHiredAt(employee.getHiredAt());
        dto.setActive(employee.isActive());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setEmail(user.getEmail());
        return dto;
    }
}

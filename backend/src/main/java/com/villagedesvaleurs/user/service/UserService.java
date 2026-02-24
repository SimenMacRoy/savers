package com.villagedesvaleurs.user.service;

import com.villagedesvaleurs.common.dto.PagedResponse;
import com.villagedesvaleurs.common.exception.BadRequestException;
import com.villagedesvaleurs.common.exception.ResourceNotFoundException;
import com.villagedesvaleurs.user.dto.AddressDTO;
import com.villagedesvaleurs.user.dto.UserDTO;
import com.villagedesvaleurs.user.dto.UserProfileUpdateRequest;
import com.villagedesvaleurs.user.entity.Address;
import com.villagedesvaleurs.user.entity.User;
import com.villagedesvaleurs.user.enums.UserRole;
import com.villagedesvaleurs.user.mapper.UserMapper;
import com.villagedesvaleurs.user.repository.AddressRepository;
import com.villagedesvaleurs.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final UserMapper userMapper;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email.toLowerCase())
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    public UserDTO getProfile(UUID userId) {
        return userMapper.toDTO(findUserById(userId));
    }

    @Transactional
    public UserDTO updateProfile(UUID userId, UserProfileUpdateRequest request) {
        User user = findUserById(userId);
        if (request.getFirstName() != null) user.setFirstName(request.getFirstName());
        if (request.getLastName() != null) user.setLastName(request.getLastName());
        if (request.getLanguage() != null) user.setLanguage(request.getLanguage());
        return userMapper.toDTO(userRepository.save(user));
    }

    public List<AddressDTO> getAddresses(UUID userId) {
        return addressRepository.findByUserId(userId)
                .stream()
                .map(userMapper::toDTO)
                .toList();
    }

    @Transactional
    public AddressDTO addAddress(UUID userId, AddressDTO dto) {
        // Clear existing default if this one is default
        if (dto.isDefault()) {
            addressRepository.findByUserIdAndIsDefaultTrue(userId)
                    .ifPresent(existing -> {
                        existing.setDefault(false);
                        addressRepository.save(existing);
                    });
        }
        Address address = userMapper.toEntity(dto);
        address.setUserId(userId);
        return userMapper.toDTO(addressRepository.save(address));
    }

    @Transactional
    public void deleteAddress(UUID userId, UUID addressId) {
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "id", addressId));
        if (!address.getUserId().equals(userId)) {
            throw new BadRequestException("Address does not belong to this user.");
        }
        addressRepository.delete(address);
    }

    // ─── Admin operations ─────────────────────────────────────────────────────

    public PagedResponse<UserDTO> getAllUsers(String email, UserRole role, Boolean isActive, Pageable pageable) {
        Page<UserDTO> page = userRepository.findWithFilters(email, role, isActive, pageable)
                .map(userMapper::toDTO);
        return PagedResponse.of(page);
    }

    @Transactional
    public UserDTO updateUserRole(UUID userId, UserRole newRole) {
        User user = findUserById(userId);
        user.setRole(newRole);
        return userMapper.toDTO(userRepository.save(user));
    }

    @Transactional
    public void deactivateUser(UUID userId) {
        User user = findUserById(userId);
        user.setActive(false);
        userRepository.save(user);
    }

    // ─── Private helpers ──────────────────────────────────────────────────────

    private User findUserById(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
    }
}

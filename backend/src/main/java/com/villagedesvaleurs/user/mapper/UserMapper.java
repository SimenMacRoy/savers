package com.villagedesvaleurs.user.mapper;

import com.villagedesvaleurs.user.dto.AddressDTO;
import com.villagedesvaleurs.user.dto.UserDTO;
import com.villagedesvaleurs.user.entity.Address;
import com.villagedesvaleurs.user.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {

    @Mapping(target = "active", source = "active")
    @Mapping(target = "emailVerified", source = "emailVerified")
    UserDTO toDTO(User user);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Address toEntity(AddressDTO dto);

    AddressDTO toDTO(Address address);
}

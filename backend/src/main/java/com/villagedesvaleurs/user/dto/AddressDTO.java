package com.villagedesvaleurs.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.UUID;

@Data
public class AddressDTO {

    private UUID id;

    @NotBlank(message = "Street address is required")
    @Size(max = 255)
    private String street;

    @NotBlank(message = "City is required")
    @Size(max = 100)
    private String city;

    @NotBlank(message = "Province is required")
    @Size(max = 50)
    private String province;

    @NotBlank(message = "Postal code is required")
    @Pattern(regexp = "^[A-Za-z]\\d[A-Za-z] ?\\d[A-Za-z]\\d$",
             message = "Invalid Canadian postal code format (e.g., H3A 1B4)")
    private String postalCode;

    private String country = "Canada";

    private boolean isDefault;
}

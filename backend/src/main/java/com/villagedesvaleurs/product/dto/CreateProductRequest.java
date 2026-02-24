package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.*;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class CreateProductRequest {

    @NotBlank
    @Size(max = 200)
    private String titleFr;

    @NotBlank
    @Size(max = 200)
    private String titleEn;

    @Size(max = 2000)
    private String descriptionFr;

    @Size(max = 2000)
    private String descriptionEn;

    @NotNull
    private Department department;

    @NotBlank
    @Size(max = 60)
    private String category;

    @NotNull
    @DecimalMin("0.01")
    @DecimalMax("9999.99")
    private BigDecimal price;

    @NotNull
    private TagColor tagColor;

    @NotNull
    private LocalDate tagDayAdded;

    @Size(max = 10)
    private String employeeMatricule;

    @Size(max = 20)
    private String size;

    @NotNull
    private SizeType sizeType;

    @NotNull
    private ProductCondition condition;

    private boolean isOnlineOnly = false;

    @Size(max = 500)
    private String videoUrl;
}

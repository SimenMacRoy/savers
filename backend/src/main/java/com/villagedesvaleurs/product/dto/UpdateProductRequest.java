package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.*;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class UpdateProductRequest {

    @Size(max = 200)
    private String titleFr;

    @Size(max = 200)
    private String titleEn;

    @Size(max = 2000)
    private String descriptionFr;

    @Size(max = 2000)
    private String descriptionEn;

    private Department department;

    @Size(max = 60)
    private String category;

    @DecimalMin("0.01")
    @DecimalMax("9999.99")
    private BigDecimal price;

    private TagColor tagColor;

    private LocalDate tagDayAdded;

    @Size(max = 20)
    private String size;

    private SizeType sizeType;

    private ProductCondition condition;

    private ProductStatus status;

    private Boolean isOnlineOnly;

    @Size(max = 500)
    private String videoUrl;
}

package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.*;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class ProductDTO {
    private UUID id;
    private String sku;
    private String titleFr;
    private String titleEn;
    private String descriptionFr;
    private String descriptionEn;
    private Department department;
    private String category;
    private BigDecimal price;
    private TagColor tagColor;
    private LocalDate tagDayAdded;
    private String employeeMatricule;
    private String size;
    private SizeType sizeType;
    private ProductCondition condition;
    private ProductStatus status;
    private String videoUrl;
    private String thumbnailUrl;
    private boolean isOnlineOnly;
    private int viewCount;
    private LocalDate addedAt;
    private Instant createdAt;

    // Computed discount fields
    private Integer discountPercent;
    private BigDecimal discountedPrice;
    private boolean isOnSaleToday;
}

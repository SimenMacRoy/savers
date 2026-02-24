package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.TagColor;
import lombok.Builder;
import lombok.Data;

import java.time.DayOfWeek;
import java.util.UUID;

@Data
@Builder
public class ProductDiscountDTO {
    private UUID id;
    private TagColor tagColor;
    private DayOfWeek dayOfWeek;
    private int discountPercent;
}

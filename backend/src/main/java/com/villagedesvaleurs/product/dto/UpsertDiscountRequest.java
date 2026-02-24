package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.TagColor;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.DayOfWeek;

@Data
public class UpsertDiscountRequest {

    @NotNull
    private TagColor tagColor;

    @NotNull
    private DayOfWeek dayOfWeek;

    @NotNull
    @Min(0)
    @Max(90)
    private Integer discountPercent;
}

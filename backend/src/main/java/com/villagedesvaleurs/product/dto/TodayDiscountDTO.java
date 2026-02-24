package com.villagedesvaleurs.product.dto;

import com.villagedesvaleurs.product.enums.TagColor;
import lombok.Builder;
import lombok.Data;

import java.time.DayOfWeek;
import java.util.List;

@Data
@Builder
public class TodayDiscountDTO {
    private DayOfWeek dayOfWeek;
    private List<TagColorDiscountItem> discounts;

    @Data
    @Builder
    public static class TagColorDiscountItem {
        private TagColor tagColor;
        private int discountPercent;
    }
}

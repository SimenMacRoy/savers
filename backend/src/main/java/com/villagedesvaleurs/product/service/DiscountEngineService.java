package com.villagedesvaleurs.product.service;

import com.villagedesvaleurs.product.dto.ProductDTO;
import com.villagedesvaleurs.product.dto.TodayDiscountDTO;
import com.villagedesvaleurs.product.entity.ProductDiscount;
import com.villagedesvaleurs.product.enums.TagColor;
import com.villagedesvaleurs.product.repository.ProductDiscountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DiscountEngineService {

    private final ProductDiscountRepository discountRepository;

    /**
     * Apply today's discount to a ProductDTO (mutates the discount fields).
     */
    public ProductDTO applyDiscount(ProductDTO dto) {
        DayOfWeek today = LocalDate.now().getDayOfWeek();
        Optional<ProductDiscount> discount = discountRepository
            .findByTagColorAndDayOfWeek(dto.getTagColor(), today);

        if (discount.isPresent() && discount.get().getDiscountPercent() > 0) {
            int percent = discount.get().getDiscountPercent();
            dto.setDiscountPercent(percent);
            dto.setOnSaleToday(true);
            BigDecimal multiplier = BigDecimal.ONE
                .subtract(BigDecimal.valueOf(percent).divide(BigDecimal.valueOf(100)));
            dto.setDiscountedPrice(dto.getPrice().multiply(multiplier).setScale(2, RoundingMode.HALF_UP));
        } else {
            dto.setDiscountPercent(0);
            dto.setOnSaleToday(false);
            dto.setDiscountedPrice(dto.getPrice());
        }

        return dto;
    }

    /**
     * Get today's discount schedule as a DTO.
     */
    @Cacheable(value = "todayDiscounts", key = "#root.method.name")
    public TodayDiscountDTO getTodayDiscounts() {
        DayOfWeek today = LocalDate.now().getDayOfWeek();
        List<ProductDiscount> discounts = discountRepository.findByDayOfWeek(today);

        List<TodayDiscountDTO.TagColorDiscountItem> items = discounts.stream()
            .map(d -> TodayDiscountDTO.TagColorDiscountItem.builder()
                .tagColor(d.getTagColor())
                .discountPercent(d.getDiscountPercent())
                .build())
            .collect(Collectors.toList());

        return TodayDiscountDTO.builder()
            .dayOfWeek(today)
            .discounts(items)
            .build();
    }

    /**
     * Get discount percent for a specific tag color today.
     */
    public int getDiscountForTagColor(TagColor tagColor) {
        DayOfWeek today = LocalDate.now().getDayOfWeek();
        return discountRepository.findByTagColorAndDayOfWeek(tagColor, today)
            .map(ProductDiscount::getDiscountPercent)
            .orElse(0);
    }

    /**
     * Get the full weekly discount schedule as a map: dayOfWeek → Map<tagColor, percent>.
     */
    public Map<DayOfWeek, Map<TagColor, Integer>> getFullSchedule() {
        return discountRepository.findAllByOrderByDayOfWeekAscTagColorAsc().stream()
            .collect(Collectors.groupingBy(
                ProductDiscount::getDayOfWeek,
                Collectors.toMap(
                    ProductDiscount::getTagColor,
                    ProductDiscount::getDiscountPercent
                )
            ));
    }
}

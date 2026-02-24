package com.villagedesvaleurs.product.service;

import com.villagedesvaleurs.product.dto.ProductDiscountDTO;
import com.villagedesvaleurs.product.dto.UpsertDiscountRequest;
import com.villagedesvaleurs.product.entity.ProductDiscount;
import com.villagedesvaleurs.product.repository.ProductDiscountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductDiscountService {

    private final ProductDiscountRepository discountRepository;

    public List<ProductDiscountDTO> getAllDiscounts() {
        return discountRepository.findAllByOrderByDayOfWeekAscTagColorAsc().stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }

    @Transactional
    @CacheEvict(value = "todayDiscounts", allEntries = true)
    public ProductDiscountDTO upsert(UpsertDiscountRequest req) {
        ProductDiscount discount = discountRepository
            .findByTagColorAndDayOfWeek(req.getTagColor(), req.getDayOfWeek())
            .orElseGet(ProductDiscount::new);

        discount.setTagColor(req.getTagColor());
        discount.setDayOfWeek(req.getDayOfWeek());
        discount.setDiscountPercent(req.getDiscountPercent());

        return toDTO(discountRepository.save(discount));
    }

    private ProductDiscountDTO toDTO(ProductDiscount d) {
        return ProductDiscountDTO.builder()
            .id(d.getId())
            .tagColor(d.getTagColor())
            .dayOfWeek(d.getDayOfWeek())
            .discountPercent(d.getDiscountPercent())
            .build();
    }
}

package com.villagedesvaleurs.product.controller;

import com.villagedesvaleurs.common.dto.ApiResponse;
import com.villagedesvaleurs.product.dto.ProductDiscountDTO;
import com.villagedesvaleurs.product.dto.UpsertDiscountRequest;
import com.villagedesvaleurs.product.service.ProductDiscountService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/discounts")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('MANAGER','ADMIN','SUPER_ADMIN')")
@Tag(name = "Discounts Admin", description = "Admin endpoints for discount schedule management")
public class ProductDiscountController {

    private final ProductDiscountService discountService;

    @GetMapping
    public ApiResponse<List<ProductDiscountDTO>> getAll() {
        return ApiResponse.success(discountService.getAllDiscounts());
    }

    @PutMapping
    public ApiResponse<ProductDiscountDTO> upsert(@Valid @RequestBody UpsertDiscountRequest req) {
        return ApiResponse.success(discountService.upsert(req));
    }
}

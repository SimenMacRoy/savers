package com.villagedesvaleurs.product.controller;

import com.villagedesvaleurs.common.dto.ApiResponse;
import com.villagedesvaleurs.common.dto.PagedResponse;
import com.villagedesvaleurs.product.dto.*;
import com.villagedesvaleurs.product.enums.*;
import com.villagedesvaleurs.product.service.DiscountEngineService;
import com.villagedesvaleurs.product.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Products", description = "Product catalog endpoints")
public class ProductController {

    private final ProductService productService;
    private final DiscountEngineService discountEngine;

    // ─── Public ──────────────────────────────────────────────────────────────

    @GetMapping("/products")
    @Operation(summary = "List products with optional filters")
    public ApiResponse<PagedResponse<ProductDTO>> listProducts(
            @RequestParam(required = false) Department department,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String size,
            @RequestParam(required = false) TagColor tagColor,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) ProductCondition condition,
            @RequestParam(required = false) Boolean onSaleToday,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "newest") String sortBy,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "24") int size2
    ) {
        return ApiResponse.success(productService.findAll(
            department, category, size, tagColor,
            minPrice, maxPrice, condition,
            onSaleToday, search, sortBy, page, size2
        ));
    }

    @GetMapping("/products/{id}")
    @Operation(summary = "Get product by ID")
    public ApiResponse<ProductDTO> getById(@PathVariable UUID id) {
        return ApiResponse.success(productService.findById(id));
    }

    @GetMapping("/products/sku/{sku}")
    @Operation(summary = "Get product by SKU")
    public ApiResponse<ProductDTO> getBySku(@PathVariable String sku) {
        return ApiResponse.success(productService.findBySku(sku));
    }

    @GetMapping("/products/categories")
    @Operation(summary = "Get categories for a department")
    public ApiResponse<List<String>> getCategories(@RequestParam Department department) {
        return ApiResponse.success(productService.getCategoriesByDepartment(department));
    }

    @GetMapping("/discounts/today")
    @Operation(summary = "Get today's tag-color discounts")
    public ApiResponse<TodayDiscountDTO> getTodayDiscounts() {
        return ApiResponse.success(discountEngine.getTodayDiscounts());
    }

    @GetMapping("/discounts/schedule")
    @Operation(summary = "Get the full weekly discount schedule")
    public ApiResponse<?> getDiscountSchedule() {
        return ApiResponse.success(discountEngine.getFullSchedule());
    }

    // ─── Admin ────────────────────────────────────────────────────────────────

    @PostMapping("/admin/products")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAnyRole('EMPLOYEE','MANAGER','ADMIN','SUPER_ADMIN')")
    @Operation(summary = "Create a new product listing")
    public ApiResponse<ProductDTO> createProduct(@Valid @RequestBody CreateProductRequest req) {
        return ApiResponse.success(productService.create(req));
    }

    @PutMapping("/admin/products/{id}")
    @PreAuthorize("hasAnyRole('EMPLOYEE','MANAGER','ADMIN','SUPER_ADMIN')")
    @Operation(summary = "Update a product")
    public ApiResponse<ProductDTO> updateProduct(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateProductRequest req
    ) {
        return ApiResponse.success(productService.update(id, req));
    }

    @DeleteMapping("/admin/products/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN','SUPER_ADMIN')")
    @Operation(summary = "Soft-delete a product (sets status to REMOVED)")
    public ApiResponse<Void> deleteProduct(@PathVariable UUID id) {
        productService.delete(id);
        return ApiResponse.success(null);
    }
}

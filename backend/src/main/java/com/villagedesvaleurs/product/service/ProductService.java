package com.villagedesvaleurs.product.service;

import com.villagedesvaleurs.common.dto.PagedResponse;
import com.villagedesvaleurs.common.exception.ResourceNotFoundException;
import com.villagedesvaleurs.product.dto.*;
import com.villagedesvaleurs.product.entity.Product;
import com.villagedesvaleurs.product.enums.*;
import com.villagedesvaleurs.product.mapper.ProductMapper;
import com.villagedesvaleurs.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final DiscountEngineService discountEngine;

    public PagedResponse<ProductDTO> findAll(
            Department department,
            String category,
            String size,
            TagColor tagColor,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            ProductCondition condition,
            Boolean onSaleToday,
            String search,
            String sortBy,
            int page,
            int pageSize
    ) {
        Sort sort = buildSort(sortBy);
        Pageable pageable = PageRequest.of(page, pageSize, sort);

        // When filtering by onSaleToday, override tagColor with today's sale colors
        TagColor effectiveTagColor = tagColor;
        if (Boolean.TRUE.equals(onSaleToday) && tagColor == null) {
            // No specific filter — apply status filter only (discount applied post-fetch)
        }

        Page<Product> productPage = productRepository.findWithFilters(
            department, category, size, effectiveTagColor,
            minPrice, maxPrice, condition,
            ProductStatus.AVAILABLE,
            search, pageable
        );

        List<ProductDTO> dtos = productPage.getContent().stream()
            .map(productMapper::toDTO)
            .map(discountEngine::applyDiscount)
            .filter(dto -> !Boolean.TRUE.equals(onSaleToday) || dto.isOnSaleToday())
            .collect(Collectors.toList());

        return PagedResponse.of(productPage, dtos);
    }

    public ProductDTO findById(UUID id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        productRepository.incrementViewCount(id);
        return discountEngine.applyDiscount(productMapper.toDTO(product));
    }

    public ProductDTO findBySku(String sku) {
        Product product = productRepository.findBySku(sku)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "sku", sku));
        productRepository.incrementViewCount(product.getId());
        return discountEngine.applyDiscount(productMapper.toDTO(product));
    }

    @Transactional
    public ProductDTO create(CreateProductRequest req) {
        Product product = Product.builder()
            .titleFr(req.getTitleFr())
            .titleEn(req.getTitleEn())
            .descriptionFr(req.getDescriptionFr())
            .descriptionEn(req.getDescriptionEn())
            .department(req.getDepartment())
            .category(req.getCategory())
            .price(req.getPrice())
            .tagColor(req.getTagColor())
            .tagDayAdded(req.getTagDayAdded())
            .employeeMatricule(req.getEmployeeMatricule())
            .size(req.getSize())
            .sizeType(req.getSizeType())
            .condition(req.getCondition())
            .isOnlineOnly(req.isOnlineOnly())
            .videoUrl(req.getVideoUrl())
            .status(ProductStatus.AVAILABLE)
            .build();

        return discountEngine.applyDiscount(productMapper.toDTO(productRepository.save(product)));
    }

    @Transactional
    public ProductDTO update(UUID id, UpdateProductRequest req) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));

        productMapper.updateFromRequest(req, product);
        return discountEngine.applyDiscount(productMapper.toDTO(productRepository.save(product)));
    }

    @Transactional
    public ProductDTO updateThumbnail(UUID id, String thumbnailUrl) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        product.setThumbnailUrl(thumbnailUrl);
        return productMapper.toDTO(productRepository.save(product));
    }

    @Transactional
    public ProductDTO updateVideo(UUID id, String videoUrl) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        product.setVideoUrl(videoUrl);
        return productMapper.toDTO(productRepository.save(product));
    }

    @Transactional
    public void delete(UUID id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        product.setStatus(ProductStatus.REMOVED);
        productRepository.save(product);
    }

    public List<String> getCategoriesByDepartment(Department department) {
        return productRepository.findCategoriesByDepartment(department);
    }

    private Sort buildSort(String sortBy) {
        if (sortBy == null) return Sort.by(Sort.Direction.DESC, "createdAt");
        return switch (sortBy) {
            case "priceLow"  -> Sort.by(Sort.Direction.ASC, "price");
            case "priceHigh" -> Sort.by(Sort.Direction.DESC, "price");
            case "newest"    -> Sort.by(Sort.Direction.DESC, "addedAt");
            case "discount"  -> Sort.by(Sort.Direction.DESC, "tagColor");
            default          -> Sort.by(Sort.Direction.DESC, "createdAt");
        };
    }
}

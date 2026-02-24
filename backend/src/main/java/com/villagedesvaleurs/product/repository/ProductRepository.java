package com.villagedesvaleurs.product.repository;

import com.villagedesvaleurs.product.entity.Product;
import com.villagedesvaleurs.product.enums.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {

    Optional<Product> findBySku(String sku);

    boolean existsBySku(String sku);

    @Query("""
        SELECT p FROM Product p
        WHERE (:department IS NULL OR p.department = :department)
          AND (:category IS NULL OR LOWER(p.category) = LOWER(:category))
          AND (:size IS NULL OR LOWER(p.size) = LOWER(:size))
          AND (:tagColor IS NULL OR p.tagColor = :tagColor)
          AND (:minPrice IS NULL OR p.price >= :minPrice)
          AND (:maxPrice IS NULL OR p.price <= :maxPrice)
          AND (:condition IS NULL OR p.condition = :condition)
          AND (:status IS NULL OR p.status = :status)
          AND (
            :search IS NULL OR :search = ''
            OR LOWER(p.titleFr) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(p.titleEn) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(p.descriptionFr) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(p.descriptionEn) LIKE LOWER(CONCAT('%', :search, '%'))
            OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :search, '%'))
          )
        """)
    Page<Product> findWithFilters(
        @Param("department") Department department,
        @Param("category") String category,
        @Param("size") String size,
        @Param("tagColor") TagColor tagColor,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice,
        @Param("condition") ProductCondition condition,
        @Param("status") ProductStatus status,
        @Param("search") String search,
        Pageable pageable
    );

    @Query("""
        SELECT p FROM Product p
        WHERE p.tagColor = :tagColor
          AND p.status = 'AVAILABLE'
        ORDER BY p.addedAt DESC
        """)
    Page<Product> findByTagColorAndAvailable(@Param("tagColor") TagColor tagColor, Pageable pageable);

    @Modifying
    @Query("UPDATE Product p SET p.viewCount = p.viewCount + 1 WHERE p.id = :id")
    void incrementViewCount(@Param("id") UUID id);

    @Query("SELECT DISTINCT p.category FROM Product p WHERE p.department = :department ORDER BY p.category")
    java.util.List<String> findCategoriesByDepartment(@Param("department") Department department);

    @Query("SELECT DISTINCT p.size FROM Product p WHERE p.sizeType = :sizeType AND p.size IS NOT NULL ORDER BY p.size")
    java.util.List<String> findSizesBySizeType(@Param("sizeType") SizeType sizeType);
}

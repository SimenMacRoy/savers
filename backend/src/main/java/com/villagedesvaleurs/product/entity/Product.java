package com.villagedesvaleurs.product.entity;

import com.villagedesvaleurs.common.entity.BaseEntity;
import com.villagedesvaleurs.product.enums.*;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product extends BaseEntity {

    @Column(nullable = false, unique = true, length = 20)
    private String sku;

    @Column(name = "title_fr", nullable = false, length = 200)
    private String titleFr;

    @Column(name = "title_en", nullable = false, length = 200)
    private String titleEn;

    @Column(name = "description_fr", columnDefinition = "TEXT")
    private String descriptionFr;

    @Column(name = "description_en", columnDefinition = "TEXT")
    private String descriptionEn;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Department department;

    @Column(nullable = false, length = 60)
    private String category;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Enumerated(EnumType.STRING)
    @Column(name = "tag_color", nullable = false, length = 10)
    private TagColor tagColor;

    @Column(name = "tag_day_added", nullable = false)
    private LocalDate tagDayAdded;

    @Column(name = "employee_matricule", length = 10)
    private String employeeMatricule;

    @Column(length = 20)
    private String size;

    @Enumerated(EnumType.STRING)
    @Column(name = "size_type", nullable = false, length = 20)
    @Builder.Default
    private SizeType sizeType = SizeType.N_A;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    @Builder.Default
    private ProductCondition condition = ProductCondition.GOOD;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    @Builder.Default
    private ProductStatus status = ProductStatus.AVAILABLE;

    @Column(name = "video_url", length = 500)
    private String videoUrl;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Column(name = "is_online_only", nullable = false)
    @Builder.Default
    private boolean isOnlineOnly = false;

    @Column(name = "view_count", nullable = false)
    @Builder.Default
    private int viewCount = 0;

    @Column(name = "added_at", nullable = false)
    private LocalDate addedAt;

    // Full-text search vector managed by PostgreSQL trigger
    @Column(name = "search_vector", insertable = false, updatable = false, columnDefinition = "tsvector")
    private String searchVector;

    @PrePersist
    protected void prePersist() {
        if (addedAt == null) {
            addedAt = LocalDate.now();
        }
        if (tagDayAdded == null) {
            tagDayAdded = LocalDate.now();
        }
        if (sku == null) {
            sku = generateSku();
        }
    }

    private String generateSku() {
        return "VDV-" + UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
    }
}

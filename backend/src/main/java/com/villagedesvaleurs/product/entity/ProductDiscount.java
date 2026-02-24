package com.villagedesvaleurs.product.entity;

import com.villagedesvaleurs.common.entity.BaseEntity;
import com.villagedesvaleurs.product.enums.TagColor;
import jakarta.persistence.*;
import lombok.*;

import java.time.DayOfWeek;

@Entity
@Table(name = "product_discounts",
    uniqueConstraints = @UniqueConstraint(
        name = "uq_discount_color_day",
        columnNames = {"tag_color", "day_of_week"}
    )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDiscount extends BaseEntity {

    @Enumerated(EnumType.STRING)
    @Column(name = "tag_color", nullable = false, length = 10)
    private TagColor tagColor;

    @Enumerated(EnumType.STRING)
    @Column(name = "day_of_week", nullable = false, length = 10)
    private DayOfWeek dayOfWeek;

    @Column(name = "discount_percent", nullable = false)
    private int discountPercent;
}

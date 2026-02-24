package com.villagedesvaleurs.product.repository;

import com.villagedesvaleurs.product.entity.ProductDiscount;
import com.villagedesvaleurs.product.enums.TagColor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.DayOfWeek;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductDiscountRepository extends JpaRepository<ProductDiscount, UUID> {

    Optional<ProductDiscount> findByTagColorAndDayOfWeek(TagColor tagColor, DayOfWeek dayOfWeek);

    List<ProductDiscount> findByDayOfWeek(DayOfWeek dayOfWeek);

    List<ProductDiscount> findAllByOrderByDayOfWeekAscTagColorAsc();
}

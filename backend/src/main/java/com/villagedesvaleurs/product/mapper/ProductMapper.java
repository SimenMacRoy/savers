package com.villagedesvaleurs.product.mapper;

import com.villagedesvaleurs.product.dto.ProductDTO;
import com.villagedesvaleurs.product.entity.Product;
import org.mapstruct.*;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProductMapper {

    @Mapping(target = "discountPercent", ignore = true)
    @Mapping(target = "discountedPrice", ignore = true)
    @Mapping(target = "isOnSaleToday", ignore = true)
    ProductDTO toDTO(Product product);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateFromRequest(com.villagedesvaleurs.product.dto.UpdateProductRequest request, @MappingTarget Product product);
}

package com.villagedesvaleurs.media.controller;

import com.villagedesvaleurs.common.dto.ApiResponse;
import com.villagedesvaleurs.media.service.CloudinaryService;
import com.villagedesvaleurs.product.dto.ProductDTO;
import com.villagedesvaleurs.product.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin/products/{id}/media")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('EMPLOYEE','MANAGER','ADMIN','SUPER_ADMIN')")
@Tag(name = "Media", description = "Product media upload endpoints")
public class MediaController {

    private final CloudinaryService cloudinaryService;
    private final ProductService productService;

    @PostMapping(value = "/thumbnail", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload or replace product thumbnail image")
    public ApiResponse<ProductDTO> uploadThumbnail(
            @PathVariable UUID id,
            @RequestParam("file") MultipartFile file
    ) {
        // Delete old thumbnail if present
        ProductDTO existing = productService.findById(id);
        if (existing.getThumbnailUrl() != null) {
            cloudinaryService.deleteByUrl(existing.getThumbnailUrl());
        }

        String url = cloudinaryService.uploadProductImage(file, id.toString());
        ProductDTO updated = productService.updateThumbnail(id, url);
        return ApiResponse.success(updated);
    }

    @PostMapping(value = "/video", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload or replace product video")
    public ApiResponse<ProductDTO> uploadVideo(
            @PathVariable UUID id,
            @RequestParam("file") MultipartFile file
    ) {
        // Delete old video if present
        ProductDTO existing = productService.findById(id);
        if (existing.getVideoUrl() != null) {
            cloudinaryService.deleteByUrl(existing.getVideoUrl());
        }

        String url = cloudinaryService.uploadProductVideo(file, id.toString());
        ProductDTO updated = productService.updateVideo(id, url);
        return ApiResponse.success(updated);
    }

    @DeleteMapping("/thumbnail")
    @Operation(summary = "Remove product thumbnail")
    public ApiResponse<ProductDTO> deleteThumbnail(@PathVariable UUID id) {
        ProductDTO existing = productService.findById(id);
        if (existing.getThumbnailUrl() != null) {
            cloudinaryService.deleteByUrl(existing.getThumbnailUrl());
        }
        ProductDTO updated = productService.updateThumbnail(id, null);
        return ApiResponse.success(updated);
    }

    @DeleteMapping("/video")
    @Operation(summary = "Remove product video")
    public ApiResponse<ProductDTO> deleteVideo(@PathVariable UUID id) {
        ProductDTO existing = productService.findById(id);
        if (existing.getVideoUrl() != null) {
            cloudinaryService.deleteByUrl(existing.getVideoUrl());
        }
        ProductDTO updated = productService.updateVideo(id, null);
        return ApiResponse.success(updated);
    }
}

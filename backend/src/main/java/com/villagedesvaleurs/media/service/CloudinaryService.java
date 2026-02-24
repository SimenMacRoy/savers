package com.villagedesvaleurs.media.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.villagedesvaleurs.common.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class CloudinaryService {

    private final Cloudinary cloudinary;

    private static final long MAX_IMAGE_SIZE = 10L * 1024 * 1024;  // 10 MB
    private static final long MAX_VIDEO_SIZE = 500L * 1024 * 1024; // 500 MB

    /**
     * Upload a product thumbnail image.
     *
     * @return secure URL of the uploaded image
     */
    public String uploadProductImage(MultipartFile file, String productId) {
        validateImageFile(file);
        try {
            String publicId = "products/" + productId + "/thumbnail_" + UUID.randomUUID();
            Map<?, ?> result = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                "public_id", publicId,
                "resource_type", "image",
                "transformation", "c_fill,w_800,h_800,q_auto,f_auto",
                "overwrite", true
            ));
            return (String) result.get("secure_url");
        } catch (IOException e) {
            log.error("Failed to upload product image for product {}: {}", productId, e.getMessage());
            throw new BadRequestException("Failed to upload image: " + e.getMessage());
        }
    }

    /**
     * Upload a product video.
     *
     * @return secure URL of the uploaded video
     */
    public String uploadProductVideo(MultipartFile file, String productId) {
        validateVideoFile(file);
        try {
            String publicId = "products/" + productId + "/video_" + UUID.randomUUID();
            Map<?, ?> result = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                "public_id", publicId,
                "resource_type", "video",
                "overwrite", true
            ));
            return (String) result.get("secure_url");
        } catch (IOException e) {
            log.error("Failed to upload product video for product {}: {}", productId, e.getMessage());
            throw new BadRequestException("Failed to upload video: " + e.getMessage());
        }
    }

    /**
     * Delete a resource from Cloudinary by URL.
     */
    public void deleteByUrl(String secureUrl) {
        if (secureUrl == null || secureUrl.isBlank()) return;
        try {
            // Extract public_id from URL
            String publicId = extractPublicId(secureUrl);
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        } catch (IOException e) {
            log.warn("Failed to delete Cloudinary resource {}: {}", secureUrl, e.getMessage());
        }
    }

    private void validateImageFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Image file is required");
        }
        if (file.getSize() > MAX_IMAGE_SIZE) {
            throw new BadRequestException("Image file exceeds maximum size of 10 MB");
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BadRequestException("File must be an image (JPEG, PNG, WEBP)");
        }
    }

    private void validateVideoFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Video file is required");
        }
        if (file.getSize() > MAX_VIDEO_SIZE) {
            throw new BadRequestException("Video file exceeds maximum size of 500 MB");
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("video/")) {
            throw new BadRequestException("File must be a video (MP4, MOV, etc.)");
        }
    }

    private String extractPublicId(String secureUrl) {
        // Cloudinary URLs: https://res.cloudinary.com/{cloud}/image/upload/v{version}/{public_id}.{ext}
        int uploadIndex = secureUrl.indexOf("/upload/");
        if (uploadIndex == -1) return secureUrl;
        String afterUpload = secureUrl.substring(uploadIndex + 8);
        // Strip version segment if present (v1234567890/)
        if (afterUpload.startsWith("v") && afterUpload.indexOf('/') > 0) {
            afterUpload = afterUpload.substring(afterUpload.indexOf('/') + 1);
        }
        // Strip extension
        int dotIndex = afterUpload.lastIndexOf('.');
        return dotIndex > 0 ? afterUpload.substring(0, dotIndex) : afterUpload;
    }
}

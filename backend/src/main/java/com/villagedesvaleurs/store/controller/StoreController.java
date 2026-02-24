package com.villagedesvaleurs.store.controller;

import com.villagedesvaleurs.common.dto.ApiResponse;
import com.villagedesvaleurs.store.dto.StoreDTO;
import com.villagedesvaleurs.store.service.StoreService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/stores")
@RequiredArgsConstructor
@Tag(name = "Stores", description = "Store locator and donation drop-off points")
public class StoreController {

    private final StoreService storeService;

    @GetMapping
    @Operation(summary = "List all stores")
    public ResponseEntity<ApiResponse<List<StoreDTO>>> getAllStores() {
        return ResponseEntity.ok(ApiResponse.success(storeService.getAllStores()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get store by ID")
    public ResponseEntity<ApiResponse<StoreDTO>> getStore(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(storeService.getStore(id)));
    }

    @GetMapping("/donations")
    @Operation(summary = "List stores that accept donations")
    public ResponseEntity<ApiResponse<List<StoreDTO>>> getDonationStores() {
        return ResponseEntity.ok(ApiResponse.success(storeService.getDonationStores()));
    }
}

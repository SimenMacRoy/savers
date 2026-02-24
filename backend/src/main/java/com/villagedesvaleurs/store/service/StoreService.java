package com.villagedesvaleurs.store.service;

import com.villagedesvaleurs.common.exception.ResourceNotFoundException;
import com.villagedesvaleurs.store.dto.StoreDTO;
import com.villagedesvaleurs.store.entity.Store;
import com.villagedesvaleurs.store.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StoreService {

    private final StoreRepository storeRepository;

    public List<StoreDTO> getAllStores() {
        return storeRepository.findAll().stream().map(this::toDTO).toList();
    }

    public List<StoreDTO> getDonationStores() {
        return storeRepository.findByAcceptsDonationsTrue().stream().map(this::toDTO).toList();
    }

    public StoreDTO getStore(UUID id) {
        return storeRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new ResourceNotFoundException("Store", "id", id));
    }

    private StoreDTO toDTO(Store store) {
        StoreDTO dto = new StoreDTO();
        dto.setId(store.getId());
        dto.setNameFr(store.getNameFr());
        dto.setNameEn(store.getNameEn());
        dto.setAddress(store.getAddress());
        dto.setCity(store.getCity());
        dto.setProvince(store.getProvince());
        dto.setPhone(store.getPhone());
        dto.setAcceptsDonations(store.isAcceptsDonations());
        return dto;
    }
}

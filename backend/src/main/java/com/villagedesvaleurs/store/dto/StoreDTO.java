package com.villagedesvaleurs.store.dto;

import lombok.Data;

import java.util.UUID;

@Data
public class StoreDTO {
    private UUID id;
    private String nameFr;
    private String nameEn;
    private String address;
    private String city;
    private String province;
    private String phone;
    private boolean acceptsDonations;
}

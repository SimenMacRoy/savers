package com.villagedesvaleurs.store.entity;

import com.villagedesvaleurs.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "stores")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Store extends BaseEntity {

    @Column(name = "name_fr", nullable = false, length = 255)
    private String nameFr;

    @Column(name = "name_en", nullable = false, length = 255)
    private String nameEn;

    @Column(name = "address", nullable = false, length = 255)
    private String address;

    @Column(name = "city", nullable = false, length = 100)
    private String city;

    @Column(name = "province", nullable = false, length = 50)
    private String province;

    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "accepts_donations", nullable = false)
    @Builder.Default
    private boolean acceptsDonations = true;
}

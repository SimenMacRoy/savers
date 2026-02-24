package com.villagedesvaleurs.store.repository;

import com.villagedesvaleurs.store.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StoreRepository extends JpaRepository<Store, UUID> {

    List<Store> findByAcceptsDonationsTrue();
}

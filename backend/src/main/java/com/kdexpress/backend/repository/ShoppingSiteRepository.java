package com.kdexpress.backend.repository;

import com.kdexpress.backend.model.ShoppingSite;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShoppingSiteRepository extends JpaRepository<ShoppingSite, Long> {
    List<ShoppingSite> findAllByOrderByDisplayOrderAsc();
}

package com.kdexpress.backend.repository;

import com.kdexpress.backend.model.RateSetting;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RateSettingRepository extends JpaRepository<RateSetting, Long> {
}

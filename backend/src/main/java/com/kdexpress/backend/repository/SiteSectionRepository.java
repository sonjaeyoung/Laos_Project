package com.kdexpress.backend.repository;

import com.kdexpress.backend.model.SiteSection;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteSectionRepository extends JpaRepository<SiteSection, Long> {
    List<SiteSection> findByPublishedTrueOrderByDisplayOrderAsc();
    List<SiteSection> findAllByOrderByDisplayOrderAsc();
    Optional<SiteSection> findBySlug(String slug);
}

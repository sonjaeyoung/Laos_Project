package com.kdexpress.backend.dto;

import java.util.List;

public record SectionDto(
        Long id,
        String slug,
        String sectionType,
        Integer displayOrder,
        Boolean published,
        List<TranslationDto> translations
) {}

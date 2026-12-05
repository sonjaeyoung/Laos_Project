package com.kdexpress.backend.dto;

import java.util.List;

public record PublicContentDto(
        List<SectionDto> sections,
        List<ShoppingSiteDto> shoppingSites,
        RateDto rate
) {}

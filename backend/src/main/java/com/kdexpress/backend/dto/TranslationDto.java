package com.kdexpress.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record TranslationDto(
        @NotBlank String locale,
        @NotBlank String title,
        String subtitle,
        @NotBlank String body,
        String ctaLabel,
        String ctaHref
) {}

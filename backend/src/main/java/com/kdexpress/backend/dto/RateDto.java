package com.kdexpress.backend.dto;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record RateDto(
        Long id,
        @NotNull BigDecimal servicePercent,
        @NotNull BigDecimal generalRateUsd,
        @NotNull BigDecimal specialRateUsd,
        @NotNull BigDecimal maxOrderUsd,
        @NotNull BigDecimal volumetricFactor,
        String updatedNoteLo,
        String updatedNoteEn
) {}

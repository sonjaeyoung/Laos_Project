package com.kdexpress.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record SectionUpdateRequest(
        @NotBlank String sectionType,
        @NotNull Integer displayOrder,
        @NotNull Boolean published,
        @NotEmpty List<@Valid TranslationDto> translations
) {}

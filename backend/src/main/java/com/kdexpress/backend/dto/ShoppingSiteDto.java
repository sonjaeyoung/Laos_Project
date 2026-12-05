package com.kdexpress.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ShoppingSiteDto(Long id, @NotBlank String name, @NotBlank String url, @NotNull Integer displayOrder) {}

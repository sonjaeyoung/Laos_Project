package com.kdexpress.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record MemberRequest(
        @Size(max = 80) String memberNumber,
        @NotBlank @Size(max = 160) String customerName,
        @NotBlank @Size(max = 80) String phone,
        @NotBlank @Size(max = 500) String address,
        @NotBlank @Size(max = 800) String productUrl
) {}

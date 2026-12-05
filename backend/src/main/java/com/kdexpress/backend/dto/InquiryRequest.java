package com.kdexpress.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record InquiryRequest(
        @NotBlank @Size(max = 160) String customerName,
        @NotBlank @Size(max = 80) String phone,
        @NotBlank @Size(max = 800) String productUrl,
        @Size(max = 4000) String note,
        @Size(max = 80) String memberNumber
) {}

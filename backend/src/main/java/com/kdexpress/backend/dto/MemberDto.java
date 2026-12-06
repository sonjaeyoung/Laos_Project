package com.kdexpress.backend.dto;

import java.time.LocalDateTime;

public record MemberDto(
        Long id,
        String memberNumber,
        String customerName,
        String phone,
        String address,
        String productUrl,
        LocalDateTime createdAt
) {}

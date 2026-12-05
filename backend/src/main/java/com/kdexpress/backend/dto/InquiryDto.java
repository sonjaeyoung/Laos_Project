package com.kdexpress.backend.dto;

import java.time.LocalDateTime;

public record InquiryDto(Long id, String customerName, String phone, String productUrl, String note, String memberNumber, String status, LocalDateTime createdAt) {}

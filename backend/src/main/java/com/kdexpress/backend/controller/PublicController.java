package com.kdexpress.backend.controller;

import com.kdexpress.backend.dto.ExchangeRateResponse;
import com.kdexpress.backend.dto.InquiryDto;
import com.kdexpress.backend.dto.InquiryRequest;
import com.kdexpress.backend.dto.MemberDto;
import com.kdexpress.backend.dto.MemberRequest;
import com.kdexpress.backend.dto.PublicContentDto;
import com.kdexpress.backend.service.ContentService;
import com.kdexpress.backend.service.ExchangeRateService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    private final ContentService contentService;
    private final ExchangeRateService exchangeRateService;

    public PublicController(ContentService contentService, ExchangeRateService exchangeRateService) {
        this.contentService = contentService;
        this.exchangeRateService = exchangeRateService;
    }

    @GetMapping("/exchange-rates")
    public ExchangeRateResponse exchangeRates() {
        try {
            return exchangeRateService.current();
        } catch (RuntimeException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Exchange rates are unavailable");
        }
    }

    @GetMapping("/content")
    public PublicContentDto content() {
        return contentService.publicContent();
    }

    @PostMapping("/inquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public InquiryDto createInquiry(@Valid @RequestBody InquiryRequest request) {
        return contentService.createInquiry(request);
    }

    @PostMapping("/members")
    @ResponseStatus(HttpStatus.CREATED)
    public MemberDto createMember(@Valid @RequestBody MemberRequest request) {
        return contentService.createMember(request);
    }
}

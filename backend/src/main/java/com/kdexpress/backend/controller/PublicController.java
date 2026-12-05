package com.kdexpress.backend.controller;

import com.kdexpress.backend.dto.InquiryDto;
import com.kdexpress.backend.dto.InquiryRequest;
import com.kdexpress.backend.dto.PublicContentDto;
import com.kdexpress.backend.service.ContentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    private final ContentService contentService;

    public PublicController(ContentService contentService) {
        this.contentService = contentService;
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
}

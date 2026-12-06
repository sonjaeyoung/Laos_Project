package com.kdexpress.backend.controller;

import com.kdexpress.backend.dto.*;
import com.kdexpress.backend.service.AdminAuthService;
import com.kdexpress.backend.service.ContentService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final AdminAuthService adminAuthService;
    private final ContentService contentService;

    public AdminController(AdminAuthService adminAuthService, ContentService contentService) {
        this.adminAuthService = adminAuthService;
        this.contentService = contentService;
    }

    @PostMapping("/auth/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return adminAuthService.login(request);
    }

    @GetMapping("/sections")
    public List<SectionDto> sections() {
        return contentService.allSections();
    }

    @PutMapping("/sections/{id}")
    public SectionDto updateSection(@PathVariable Long id, @Valid @RequestBody SectionUpdateRequest request) {
        return contentService.updateSection(id, request);
    }

    @GetMapping("/shopping-sites")
    public List<ShoppingSiteDto> shoppingSites() {
        return contentService.shoppingSites();
    }

    @PostMapping("/shopping-sites")
    public ShoppingSiteDto saveShoppingSite(@Valid @RequestBody ShoppingSiteDto request) {
        return contentService.saveShoppingSite(request);
    }

    @DeleteMapping("/shopping-sites/{id}")
    public void deleteShoppingSite(@PathVariable Long id) {
        contentService.deleteShoppingSite(id);
    }

    @GetMapping("/rate")
    public RateDto rate() {
        return contentService.rate();
    }

    @PutMapping("/rate")
    public RateDto updateRate(@Valid @RequestBody RateDto request) {
        return contentService.updateRate(request);
    }

    @GetMapping("/inquiries")
    public List<InquiryDto> inquiries() {
        return contentService.inquiries();
    }

    @GetMapping("/members")
    public List<MemberDto> members() {
        return contentService.members();
    }

    @PatchMapping("/inquiries/{id}/status")
    public InquiryDto updateInquiryStatus(@PathVariable Long id, @RequestBody StatusRequest request) {
        return contentService.updateInquiryStatus(id, request.status());
    }

    public record StatusRequest(String status) {}
}

package com.kdexpress.backend.service;

import com.kdexpress.backend.dto.*;
import com.kdexpress.backend.model.*;
import com.kdexpress.backend.repository.*;
import jakarta.persistence.EntityNotFoundException;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContentService {
    private final SiteSectionRepository sectionRepository;
    private final ShoppingSiteRepository shoppingSiteRepository;
    private final RateSettingRepository rateRepository;
    private final InquiryRepository inquiryRepository;
    private final MemberRepository memberRepository;

    public ContentService(
            SiteSectionRepository sectionRepository,
            ShoppingSiteRepository shoppingSiteRepository,
            RateSettingRepository rateRepository,
            InquiryRepository inquiryRepository,
            MemberRepository memberRepository
    ) {
        this.sectionRepository = sectionRepository;
        this.shoppingSiteRepository = shoppingSiteRepository;
        this.rateRepository = rateRepository;
        this.inquiryRepository = inquiryRepository;
        this.memberRepository = memberRepository;
    }

    @Transactional(readOnly = true)
    public PublicContentDto publicContent() {
        return new PublicContentDto(
                sectionRepository.findByPublishedTrueOrderByDisplayOrderAsc().stream().map(ContentMapper::toSectionDto).toList(),
                shoppingSiteRepository.findAllByOrderByDisplayOrderAsc().stream().map(ContentMapper::toShoppingSiteDto).toList(),
                rateRepository.findAll().stream().findFirst().map(ContentMapper::toRateDto).orElse(null)
        );
    }

    @Transactional(readOnly = true)
    public List<SectionDto> allSections() {
        return sectionRepository.findAllByOrderByDisplayOrderAsc().stream().map(ContentMapper::toSectionDto).toList();
    }

    @Transactional
    public SectionDto updateSection(Long id, SectionUpdateRequest request) {
        SiteSection section = sectionRepository.findById(id).orElseThrow(EntityNotFoundException::new);
        section.setSectionType(request.sectionType());
        section.setDisplayOrder(request.displayOrder());
        section.setPublished(request.published());
        section.getTranslations().clear();
        request.translations().forEach(dto -> {
            SectionTranslation translation = new SectionTranslation();
            translation.setSection(section);
            translation.setLocale(dto.locale());
            translation.setTitle(dto.title());
            translation.setSubtitle(dto.subtitle());
            translation.setBody(dto.body());
            translation.setCtaLabel(dto.ctaLabel());
            translation.setCtaHref(dto.ctaHref());
            section.getTranslations().add(translation);
        });
        return ContentMapper.toSectionDto(sectionRepository.save(section));
    }

    @Transactional(readOnly = true)
    public List<ShoppingSiteDto> shoppingSites() {
        return shoppingSiteRepository.findAllByOrderByDisplayOrderAsc().stream().map(ContentMapper::toShoppingSiteDto).toList();
    }

    @Transactional
    public ShoppingSiteDto saveShoppingSite(ShoppingSiteDto dto) {
        ShoppingSite site = dto.id() == null ? new ShoppingSite() : shoppingSiteRepository.findById(dto.id()).orElseThrow(EntityNotFoundException::new);
        site.setName(dto.name());
        site.setUrl(dto.url());
        site.setDisplayOrder(dto.displayOrder());
        return ContentMapper.toShoppingSiteDto(shoppingSiteRepository.save(site));
    }

    @Transactional
    public void deleteShoppingSite(Long id) {
        shoppingSiteRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public RateDto rate() {
        return rateRepository.findAll().stream().min(Comparator.comparing(RateSetting::getId)).map(ContentMapper::toRateDto).orElse(null);
    }

    @Transactional
    public RateDto updateRate(RateDto dto) {
        RateSetting rate = dto.id() == null ? rateRepository.findAll().stream().findFirst().orElse(new RateSetting()) : rateRepository.findById(dto.id()).orElseThrow(EntityNotFoundException::new);
        rate.setServicePercent(dto.servicePercent());
        rate.setGeneralRateUsd(dto.generalRateUsd());
        rate.setSpecialRateUsd(dto.specialRateUsd());
        rate.setMaxOrderUsd(dto.maxOrderUsd());
        rate.setVolumetricFactor(dto.volumetricFactor());
        rate.setUpdatedNoteLo(dto.updatedNoteLo());
        rate.setUpdatedNoteEn(dto.updatedNoteEn());
        return ContentMapper.toRateDto(rateRepository.save(rate));
    }

    @Transactional
    public InquiryDto createInquiry(InquiryRequest request) {
        Inquiry inquiry = new Inquiry();
        inquiry.setCustomerName(request.customerName());
        inquiry.setPhone(request.phone());
        inquiry.setProductUrl(request.productUrl());
        inquiry.setNote(request.note());
        inquiry.setMemberNumber(normalizeMemberNumber(request.memberNumber()));
        return ContentMapper.toInquiryDto(inquiryRepository.save(inquiry));
    }

    @Transactional(readOnly = true)
    public List<InquiryDto> inquiries() {
        return inquiryRepository.findAllByOrderByCreatedAtDesc().stream().map(ContentMapper::toInquiryDto).toList();
    }

    private static String normalizeMemberNumber(String memberNumber) {
        if (memberNumber == null) {
            return null;
        }
        String trimmed = memberNumber.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    @Transactional
    public MemberDto createMember(MemberRequest request) {
        ServiceMember member = new ServiceMember();
        member.setMemberNumber(normalizeMemberNumber(request.memberNumber()));
        member.setCustomerName(request.customerName().trim());
        member.setPhone(request.phone().trim());
        member.setAddress(request.address().trim());
        member.setProductUrl(request.productUrl().trim());
        return ContentMapper.toMemberDto(memberRepository.save(member));
    }

    @Transactional(readOnly = true)
    public List<MemberDto> members() {
        return memberRepository.findAllByOrderByCreatedAtDesc().stream().map(ContentMapper::toMemberDto).toList();
    }

    @Transactional
    public InquiryDto updateInquiryStatus(Long id, String status) {
        Inquiry inquiry = inquiryRepository.findById(id).orElseThrow(EntityNotFoundException::new);
        inquiry.setStatus(status);
        return ContentMapper.toInquiryDto(inquiry);
    }
}

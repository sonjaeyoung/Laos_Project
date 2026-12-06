package com.kdexpress.backend.service;

import com.kdexpress.backend.dto.*;
import com.kdexpress.backend.model.*;
import java.util.Comparator;

public final class ContentMapper {
    private ContentMapper() {}

    public static SectionDto toSectionDto(SiteSection section) {
        return new SectionDto(
                section.getId(),
                section.getSlug(),
                section.getSectionType(),
                section.getDisplayOrder(),
                section.getPublished(),
                section.getTranslations().stream()
                        .sorted(Comparator.comparing(SectionTranslation::getLocale))
                        .map(ContentMapper::toTranslationDto)
                        .toList()
        );
    }

    public static TranslationDto toTranslationDto(SectionTranslation translation) {
        return new TranslationDto(
                translation.getLocale(),
                translation.getTitle(),
                translation.getSubtitle(),
                translation.getBody(),
                translation.getCtaLabel(),
                translation.getCtaHref()
        );
    }

    public static ShoppingSiteDto toShoppingSiteDto(ShoppingSite site) {
        return new ShoppingSiteDto(site.getId(), site.getName(), site.getUrl(), site.getDisplayOrder());
    }

    public static RateDto toRateDto(RateSetting rate) {
        return new RateDto(
                rate.getId(),
                rate.getServicePercent(),
                rate.getGeneralRateUsd(),
                rate.getSpecialRateUsd(),
                rate.getMaxOrderUsd(),
                rate.getVolumetricFactor(),
                rate.getUpdatedNoteLo(),
                rate.getUpdatedNoteEn()
        );
    }

    public static MemberDto toMemberDto(ServiceMember member) {
        return new MemberDto(
                member.getId(),
                member.getMemberNumber(),
                member.getCustomerName(),
                member.getPhone(),
                member.getAddress(),
                member.getProductUrl(),
                member.getCreatedAt()
        );
    }

    public static InquiryDto toInquiryDto(Inquiry inquiry) {
        return new InquiryDto(
                inquiry.getId(),
                inquiry.getCustomerName(),
                inquiry.getPhone(),
                inquiry.getProductUrl(),
                inquiry.getNote(),
                inquiry.getMemberNumber(),
                inquiry.getStatus(),
                inquiry.getCreatedAt()
        );
    }
}

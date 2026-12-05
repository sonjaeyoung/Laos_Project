package com.kdexpress.backend.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.kdexpress.backend.dto.InquiryRequest;
import com.kdexpress.backend.repository.InquiryRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class InquiryMemberNumberTest {
    @Autowired
    private ContentService contentService;

    @Autowired
    private InquiryRepository inquiryRepository;

    @Test
    void storesMemberNumberWhenTheInquiryIncludesOne() {
        var saved = contentService.createInquiry(new InquiryRequest(
                "Somsak",
                "02055551234",
                "https://www.gmarket.co.kr/item",
                "size M",
                "  KDEX0018  "
        ));

        assertEquals("KDEX0018", saved.memberNumber());
        assertEquals("KDEX0018", inquiryRepository.findById(saved.id()).orElseThrow().getMemberNumber());
    }

    @Test
    void allowsAFirstInquiryWithoutAMemberNumber() {
        var blank = contentService.createInquiry(new InquiryRequest(
                "Anong",
                "02055559999",
                "https://www.coupang.com/vp/products/1",
                null,
                "   "
        ));
        var missing = contentService.createInquiry(new InquiryRequest(
                "Kham",
                "02055550000",
                "https://shopping.naver.com/item",
                null,
                null
        ));

        assertNull(blank.memberNumber());
        assertNull(inquiryRepository.findById(blank.id()).orElseThrow().getMemberNumber());
        assertNull(missing.memberNumber());
        assertNull(inquiryRepository.findById(missing.id()).orElseThrow().getMemberNumber());
    }
}

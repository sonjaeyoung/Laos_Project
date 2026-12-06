package com.kdexpress.backend.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.kdexpress.backend.dto.MemberRequest;
import com.kdexpress.backend.repository.MemberRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class MemberRegistrationTest {
    @Autowired
    private ContentService contentService;

    @Autowired
    private MemberRepository memberRepository;

    @Test
    void storesTheMemberServiceEntryWithoutAMemberNumber() {
        var saved = contentService.createMember(new MemberRequest(
                null,
                "  MINJAE  ",
                " 020-5903-7921 ",
                " Vientiane ",
                " https://www.gmarket.co.kr/item "
        ));

        assertNull(saved.memberNumber());
        assertEquals("MINJAE", saved.customerName());
        assertEquals("020-5903-7921", saved.phone());
        assertEquals("Vientiane", saved.address());
        assertEquals("https://www.gmarket.co.kr/item", saved.productUrl());

        var stored = memberRepository.findById(saved.id()).orElseThrow();
        assertNull(stored.getMemberNumber());
        assertEquals("MINJAE", stored.getCustomerName());
        assertEquals("020-5903-7921", stored.getPhone());
        assertEquals("Vientiane", stored.getAddress());
        assertTrue(contentService.members().stream().anyMatch(row -> saved.id().equals(row.id())));
    }

    @Test
    void storesABlankMemberNumberAsNull() {
        var saved = contentService.createMember(new MemberRequest(
                "   ",
                "ANONG",
                "02011112222",
                "Vientiane",
                "https://www.gmarket.co.kr/item"
        ));

        assertNull(saved.memberNumber());
        assertNull(memberRepository.findById(saved.id()).orElseThrow().getMemberNumber());
    }
}

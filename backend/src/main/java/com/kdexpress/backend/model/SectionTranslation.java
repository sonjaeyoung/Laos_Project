package com.kdexpress.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "section_translations", uniqueConstraints = @UniqueConstraint(columnNames = {"section_id", "locale"}))
public class SectionTranslation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "section_id", nullable = false)
    private SiteSection section;

    @Column(nullable = false)
    private String locale;

    @Column(nullable = false)
    private String title;

    private String subtitle;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String body;

    @Column(name = "cta_label")
    private String ctaLabel;

    @Column(name = "cta_href")
    private String ctaHref;

    public Long getId() { return id; }
    public SiteSection getSection() { return section; }
    public void setSection(SiteSection section) { this.section = section; }
    public String getLocale() { return locale; }
    public void setLocale(String locale) { this.locale = locale; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getSubtitle() { return subtitle; }
    public void setSubtitle(String subtitle) { this.subtitle = subtitle; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
    public String getCtaLabel() { return ctaLabel; }
    public void setCtaLabel(String ctaLabel) { this.ctaLabel = ctaLabel; }
    public String getCtaHref() { return ctaHref; }
    public void setCtaHref(String ctaHref) { this.ctaHref = ctaHref; }
}

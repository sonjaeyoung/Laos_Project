package com.kdexpress.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "rates")
public class RateSetting {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "service_percent", nullable = false)
    private BigDecimal servicePercent;
    @Column(name = "general_rate_usd", nullable = false)
    private BigDecimal generalRateUsd;
    @Column(name = "special_rate_usd", nullable = false)
    private BigDecimal specialRateUsd;
    @Column(name = "max_order_usd", nullable = false)
    private BigDecimal maxOrderUsd;
    @Column(name = "volumetric_factor", nullable = false)
    private BigDecimal volumetricFactor;
    @Column(name = "updated_note_lo", nullable = false, columnDefinition = "TEXT")
    private String updatedNoteLo;
    @Column(name = "updated_note_en", nullable = false, columnDefinition = "TEXT")
    private String updatedNoteEn;

    public Long getId() { return id; }
    public BigDecimal getServicePercent() { return servicePercent; }
    public void setServicePercent(BigDecimal servicePercent) { this.servicePercent = servicePercent; }
    public BigDecimal getGeneralRateUsd() { return generalRateUsd; }
    public void setGeneralRateUsd(BigDecimal generalRateUsd) { this.generalRateUsd = generalRateUsd; }
    public BigDecimal getSpecialRateUsd() { return specialRateUsd; }
    public void setSpecialRateUsd(BigDecimal specialRateUsd) { this.specialRateUsd = specialRateUsd; }
    public BigDecimal getMaxOrderUsd() { return maxOrderUsd; }
    public void setMaxOrderUsd(BigDecimal maxOrderUsd) { this.maxOrderUsd = maxOrderUsd; }
    public BigDecimal getVolumetricFactor() { return volumetricFactor; }
    public void setVolumetricFactor(BigDecimal volumetricFactor) { this.volumetricFactor = volumetricFactor; }
    public String getUpdatedNoteLo() { return updatedNoteLo; }
    public void setUpdatedNoteLo(String updatedNoteLo) { this.updatedNoteLo = updatedNoteLo; }
    public String getUpdatedNoteEn() { return updatedNoteEn; }
    public void setUpdatedNoteEn(String updatedNoteEn) { this.updatedNoteEn = updatedNoteEn; }
}

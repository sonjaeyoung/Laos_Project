package com.kdexpress.backend.dto;

import java.util.List;

public record ExchangeRateResponse(
        String source,
        String sourceUrl,
        String rateDate,
        String fetchedAt,
        String quote,
        String basis,
        boolean live,
        List<CurrencyRate> rates
) {
    public record CurrencyRate(String currency, String buy, String sell) {}
}

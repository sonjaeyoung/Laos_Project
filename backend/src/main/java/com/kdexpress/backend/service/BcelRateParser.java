package com.kdexpress.backend.service;

import com.kdexpress.backend.dto.ExchangeRateResponse;
import com.kdexpress.backend.dto.ExchangeRateResponse.CurrencyRate;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class BcelRateParser {
    private static final Pattern DATE = Pattern.compile("Date:\\s*(\\d{4}-\\d{2}-\\d{2})");
    private static final Pattern ROW = Pattern.compile(
            "<td[^>]*>\\s*(USD 1-20|KRW|THB|EUR 1-20)\\s*</td>\\s*"
                    + "<td[^>]*>\\s*([0-9,.-]+)\\s*</td>\\s*"
                    + "<td[^>]*>\\s*([0-9,.-]+)\\s*</td>\\s*"
                    + "<td[^>]*>\\s*([0-9,.-]+)\\s*</td>\\s*"
                    + "<td[^>]*>\\s*([0-9,.-]+)\\s*</td>",
            Pattern.CASE_INSENSITIVE
    );

    private BcelRateParser() {}

    public static ExchangeRateResponse parse(String html, String fetchedAt) {
        String compact = html.replaceAll("\\s+", " ");
        Matcher dateMatcher = DATE.matcher(compact);
        String rateDate = dateMatcher.find() ? dateMatcher.group(1) : "";
        List<CurrencyRate> rates = new ArrayList<>();
        Matcher rows = ROW.matcher(compact);
        while (rows.find()) {
            String code = rows.group(1).split(" ")[0];
            String note = rows.group(2);
            String eft = rows.group(4);
            String sell = rows.group(5);
            String buy = "-".equals(note) ? eft : note;
            if (rates.stream().noneMatch(rate -> rate.currency().equals(code))) {
                rates.add(new CurrencyRate(code, buy, sell));
            }
        }
        if (rates.size() < 4) {
            throw new IllegalStateException("BCEL rate table did not include USD, KRW, THB, and EUR");
        }
        return new ExchangeRateResponse(
                "BCEL",
                "https://www.bcel.com.la/bcel/exchange-rate.html?lang=en",
                rateDate,
                fetchedAt,
                "LAK",
                "BCEL note buy and sell rate",
                true,
                rates
        );
    }
}

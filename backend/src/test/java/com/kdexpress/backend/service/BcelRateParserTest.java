package com.kdexpress.backend.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class BcelRateParserTest {
    @Test
    void readsBuyAndSellForTheCurrenciesOnTheGuide() {
        String html = """
                <label><strong>Date: 2026-12-04</strong></label>
                <tr><td>USD 1-20</td><td>22,427</td><td>22,428</td><td>22,430</td><td>22,752</td></tr>
                <tr><td>THB</td><td>665.36</td><td>665.36</td><td>665.41</td><td>678.64</td></tr>
                <tr><td>EUR 1-20</td><td>24,236</td><td>24,237</td><td>24,239</td><td>24,721</td></tr>
                <tr><td>KRW</td><td>16.63</td><td>16.63</td><td>16.68</td><td>17.29</td></tr>
                """;

        var parsed = BcelRateParser.parse(html, "2026-12-06T00:00:00Z");

        assertEquals("2026-12-04", parsed.rateDate());
        assertEquals("22,427", parsed.rates().get(0).buy());
        assertEquals("22,752", parsed.rates().get(0).sell());
        assertEquals("KRW", parsed.rates().get(3).currency());
        assertEquals("17.29", parsed.rates().get(3).sell());
    }
}

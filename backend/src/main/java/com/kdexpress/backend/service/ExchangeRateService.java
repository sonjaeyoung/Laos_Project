package com.kdexpress.backend.service;

import com.kdexpress.backend.dto.ExchangeRateResponse;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import org.springframework.stereotype.Service;

@Service
public class ExchangeRateService {
    private static final URI BCEL = URI.create("https://www.bcel.com.la/bcel/exchange-rate.html?lang=en");
    private static final Duration CACHE_FOR = Duration.ofMinutes(10);

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(8))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();

    private volatile ExchangeRateResponse cached;
    private volatile Instant cachedAt = Instant.EPOCH;

    public ExchangeRateResponse current() {
        if (cached != null && cachedAt.plus(CACHE_FOR).isAfter(Instant.now())) {
            return cached;
        }
        synchronized (this) {
            if (cached != null && cachedAt.plus(CACHE_FOR).isAfter(Instant.now())) {
                return cached;
            }
            ExchangeRateResponse fresh = fetch();
            cached = fresh;
            cachedAt = Instant.now();
            return fresh;
        }
    }

    private ExchangeRateResponse fetch() {
        try {
            HttpRequest request = HttpRequest.newBuilder(BCEL)
                    .timeout(Duration.ofSeconds(12))
                    .header("User-Agent", "KDExpress/1.0")
                    .header("Accept", "text/html")
                    .GET()
                    .build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new IllegalStateException("BCEL returned " + response.statusCode());
            }
            return BcelRateParser.parse(response.body(), Instant.now().toString());
        } catch (Exception exception) {
            if (cached != null) {
                return cached;
            }
            throw new IllegalStateException("Could not read the BCEL exchange-rate board", exception);
        }
    }
}


package com.careerlens.backend.controller;

import java.time.Duration;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import com.careerlens.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/admin")
public class AdminPlatformController {

    private final RestClient restClient;

    private final UserRepository userRepository;


    public AdminPlatformController(
        @Value("${ai.service.url:http://localhost:8000}")
        String aiServiceUrl, @Value("${ai.service.key}") String internalApiKey,
        UserRepository userRepository
    ) {

        this.userRepository = userRepository;

        SimpleClientHttpRequestFactory factory =
            new SimpleClientHttpRequestFactory();

        factory.setConnectTimeout(Duration.ofSeconds(5));

        factory.setReadTimeout(Duration.ofSeconds(10));

        this.restClient = RestClient.builder()
            .baseUrl(aiServiceUrl)
                .defaultHeader("X-Internal-API-Key", internalApiKey)
            .requestFactory(factory)
            .build();

    }


    // AI platform statistics

    @GetMapping("/ai-statistics")
    public ResponseEntity<?> aiStatistics() {

        try {

            Map<?, ?> statistics = restClient.get()
                .uri("/platform/statistics")
                .retrieve()
                .body(Map.class);

            if (statistics == null) {

                return ResponseEntity
                    .status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                        "status", "error",
                        "message", "Empty AI service response"
                    ));

            }

            return ResponseEntity.ok(statistics);

        } catch (RestClientException exception) {

            return ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                    "status", "error",
                    "message", "AI service unavailable"
                ));

        }

    }


    // System health monitoring

    @GetMapping("/system-health")
    public ResponseEntity<Map<String, Object>> systemHealth() {

        Map<String, Object> health =
            new LinkedHashMap<>();

        health.put("backend", "UP");


        // MySQL database health

        try {

            userRepository.count();

            health.put("database", "UP");

        } catch (Exception exception) {

            health.put("database", "DOWN");

        }


        // Python AI service health

        try {

            Map<?, ?> response = restClient.get()
                .uri("/platform/statistics")
                .retrieve()
                .body(Map.class);

            health.put(
                "aiService",
                response != null &&
                "success".equals(response.get("status"))
                    ? "UP" : "DEGRADED"
            );

        } catch (RestClientException exception) {

            health.put("aiService", "DOWN");

        }


        // Adzuna configuration status
        // Does not consume live job search requests

        try {

            Map<?, ?> liveJobs = restClient.get()
                .uri("/live-jobs/status")
                .retrieve()
                .body(Map.class);

            boolean configured =
                liveJobs != null &&
                Boolean.TRUE.equals(
                    liveJobs.get("configured")
                );

            health.put(
                "adzuna",
                configured
                    ? "CONFIGURED"
                    : "NOT_CONFIGURED"
            );

        } catch (RestClientException exception) {

            health.put("adzuna", "UNAVAILABLE");

        }


        boolean healthy =
            "UP".equals(health.get("database")) &&
            "UP".equals(health.get("aiService")) &&
            "CONFIGURED".equals(health.get("adzuna"));

        health.put(
            "overallStatus",
            healthy ? "HEALTHY" : "DEGRADED"
        );

        health.put(
            "lastChecked",
            Instant.now().toString()
        );

        return ResponseEntity.ok(health);

    }

}

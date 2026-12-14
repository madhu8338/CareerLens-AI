
package com.careerlens.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Locale;

@Service
public class LiveJobService {

    private final RestClient restClient;

    public LiveJobService(
            @Value("${ai.service.url:http://localhost:8000}")
            String aiServiceUrl, @Value("${ai.service.key}") String internalApiKey) {

        SimpleClientHttpRequestFactory factory =
                new SimpleClientHttpRequestFactory();

        factory.setConnectTimeout(Duration.ofSeconds(10));
        factory.setReadTimeout(Duration.ofSeconds(60));

        this.restClient = RestClient.builder()
                .baseUrl(aiServiceUrl)
                .defaultHeader("X-Internal-API-Key", internalApiKey)
                .requestFactory(factory)
                .build();
    }


    // Check Python Live Jobs configuration

    public Map<String, Object> getConfigurationStatus() {

        try {

            Map<?, ?> response = restClient.get()
                    .uri("/live-jobs/status")
                    .accept(MediaType.APPLICATION_JSON)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Python service returned an empty response."
                );
            }

            Map<String, Object> result =
                    new LinkedHashMap<>();

            response.forEach(
                    (key, value) ->
                            result.put(String.valueOf(key), value)
            );

            return result;

        } catch (RestClientException exception) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to connect to Python Live Jobs service."
            );
        }
    }


    // Search jobs through Python FastAPI

    public String searchJobs(
            String keyword,
            String location,
            String jobType,
            int page) {

        String searchKeyword =
                keyword == null ? "" : keyword.trim();

        String searchLocation =
                location == null ? "" : location.trim();

        String type = jobType == null
                ? "all"
                : jobType.trim().toLowerCase(Locale.ROOT);


        // Validate keyword

        if (searchKeyword.isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please enter a job title or skill."
            );
        }


        // Validate input length

        if (searchKeyword.length() > 100
                || searchLocation.length() > 100) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Search input is too long."
            );
        }


        // Validate page number

        if (page < 1 || page > 20) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Page must be between 1 and 20."
            );
        }


        // Validate employment type

        if (!type.equals("all")
                && !type.equals("full_time")
                && !type.equals("part_time")
                && !type.equals("internship")
                && !type.equals("remote")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid job type."
            );
        }


        // Forward request to Python

        try {

            String response = restClient.get()

                    .uri(builder -> builder
                            .path("/live-jobs/search")
                            .queryParam("keyword", "{keyword}")
                            .queryParam("location", "{location}")
                            .queryParam("jobType", "{jobType}")
                            .queryParam("page", "{page}")
                            .build(
                                    searchKeyword,
                                    searchLocation,
                                    type,
                                    page
                            )
                    )

                    .accept(MediaType.APPLICATION_JSON)
                    .retrieve()
                    .body(String.class);


            if (response == null || response.isBlank()) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Python service returned an empty response."
                );
            }

            return response;


        } catch (RestClientResponseException exception) {

            int status =
                    exception.getStatusCode().value();

            if (status == 400 || status == 422) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid job search request."
                );
            }

            if (status == 429) {

                throw new ResponseStatusException(
                        HttpStatus.TOO_MANY_REQUESTS,
                        "Job provider API usage limit reached."
                );
            }

            if (status == 503) {

                throw new ResponseStatusException(
                        HttpStatus.SERVICE_UNAVAILABLE,
                        "Live Jobs provider is currently unavailable."
                );
            }

            if (status == 504) {

                throw new ResponseStatusException(
                        HttpStatus.GATEWAY_TIMEOUT,
                        "Job provider took too long to respond."
                );
            }

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Unable to retrieve live job listings."
            );


        } catch (RestClientException exception) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to connect to Python Live Jobs service."
            );
        }
    }
}


package com.careerlens.backend.service;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;

import org.springframework.stereotype.Service;

import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import org.springframework.web.server.ResponseStatusException;

import java.util.Map;


@Service
public class InterviewService {

    private final RestClient restClient;


    // Connect to Python AI service

    public InterviewService(

            @Value("${ai.service.url}")
            String aiServiceUrl, @Value("${ai.service.key}") String internalApiKey) {

        this.restClient = RestClient.builder()

                .baseUrl(aiServiceUrl)
                .defaultHeader("X-Internal-API-Key", internalApiKey)

                .build();

    }


    // Get interview database statistics

    public String getInterviewStatistics() {

        try {

            String response = restClient.get()

                    .uri("/interview/statistics")

                    .accept(MediaType.APPLICATION_JSON)

                    .retrieve()

                    .body(String.class);

            return validateResponse(response);

        } catch (RestClientException exception) {

            throw new ResponseStatusException(

                    HttpStatus.SERVICE_UNAVAILABLE,

                    "Interview service is currently unavailable"

            );

        }

    }


    // Get available interview topics

    public String getInterviewTopics() {

        try {

            String response = restClient.get()

                    .uri("/interview/topics")

                    .accept(MediaType.APPLICATION_JSON)

                    .retrieve()

                    .body(String.class);

            return validateResponse(response);

        } catch (RestClientException exception) {

            throw new ResponseStatusException(

                    HttpStatus.SERVICE_UNAVAILABLE,

                    "Unable to retrieve interview topics"

            );

        }

    }


    // Generate personalized interview questions

    public String generateInterview(

            Map<String, Object> request) {

        try {

            String response = restClient.post()

                    .uri("/interview/generate")

                    .contentType(MediaType.APPLICATION_JSON)

                    .accept(MediaType.APPLICATION_JSON)

                    .body(request)

                    .retrieve()

                    .body(String.class);

            return validateResponse(response);


        } catch (RestClientResponseException exception) {

            if (exception.getStatusCode().is4xxClientError()) {

                throw new ResponseStatusException(

                        exception.getStatusCode(),

                        "Invalid interview preparation request"

                );

            }

            throw new ResponseStatusException(

                    HttpStatus.BAD_GATEWAY,

                    "Interview question generation failed"

            );


        } catch (RestClientException exception) {

            throw new ResponseStatusException(

                    HttpStatus.SERVICE_UNAVAILABLE,

                    "Python interview service is unavailable"

            );

        }

    }


    // Validate response from AI service

    private String validateResponse(String response) {

        if (response == null || response.isBlank()) {

            throw new ResponseStatusException(

                    HttpStatus.BAD_GATEWAY,

                    "Empty response from interview service"

            );

        }

        return response;

    }

}

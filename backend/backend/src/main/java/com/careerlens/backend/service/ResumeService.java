
package com.careerlens.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.Locale;

@Service
public class ResumeService {

    private final RestClient restClient;

    public ResumeService(
            @Value("${ai.service.url}") String aiServiceUrl, @Value("${ai.service.key}") String internalApiKey
    ) {
        this.restClient = RestClient.builder()
                .baseUrl(aiServiceUrl)
                .defaultHeader("X-Internal-API-Key", internalApiKey)
                .build();
    }

    public String analyzeResume(MultipartFile file) {

        // Validate uploaded file
        if (file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please upload a resume"
            );
        }

        String filename = file.getOriginalFilename();

        if (filename == null ||
                !filename.toLowerCase(Locale.ROOT).endsWith(".pdf")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only PDF files are allowed"
            );
        }

        if (file.getSize() > 5 * 1024 * 1024) {

            throw new ResponseStatusException(
                    HttpStatus.PAYLOAD_TOO_LARGE,
                    "Maximum file size is 5 MB"
            );
        }

        try {

            // Convert uploaded PDF into a resource
            ByteArrayResource resource =
                    new ByteArrayResource(file.getBytes()) {

                        @Override
                        public String getFilename() {
                            return filename;
                        }
                    };

            // Configure PDF headers
            HttpHeaders fileHeaders = new HttpHeaders();

            fileHeaders.setContentType(
                    MediaType.APPLICATION_PDF
            );

            HttpEntity<ByteArrayResource> filePart =
                    new HttpEntity<>(resource, fileHeaders);

            // Prepare multipart request
            MultiValueMap<String, Object> body =
                    new LinkedMultiValueMap<>();

            body.add("file", filePart);

            // Send PDF to Python FastAPI
            String response = restClient.post()
                    .uri("/analyze-resume")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .body(String.class);

            if (response == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Empty response from AI service"
                );
            }

            return response;

        } catch (RestClientResponseException e) {

            if (e.getStatusCode().is4xxClientError()) {

                throw new ResponseStatusException(
                        e.getStatusCode(),
                        "AI service rejected the uploaded resume"
                );
            }

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "AI service failed to analyze the resume"
            );

        } catch (RestClientException e) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI service is currently unavailable"
            );

        } catch (IOException e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to read uploaded file"
            );
        }
    }
}

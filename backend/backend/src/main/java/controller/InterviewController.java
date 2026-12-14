
package com.careerlens.backend.controller;

import com.careerlens.backend.service.InterviewService;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/api/interview")
public class InterviewController {

    private final InterviewService interviewService;


    // Constructor injection

    public InterviewController(
            InterviewService interviewService) {

        this.interviewService = interviewService;

    }


    // Get interview database statistics

    @GetMapping(
            value = "/statistics",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> getStatistics() {

        return ResponseEntity.ok()

                .contentType(MediaType.APPLICATION_JSON)

                .body(
                        interviewService.getInterviewStatistics()
                );

    }


    // Get available interview topics

    @GetMapping(
            value = "/topics",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> getTopics() {

        return ResponseEntity.ok()

                .contentType(MediaType.APPLICATION_JSON)

                .body(
                        interviewService.getInterviewTopics()
                );

    }


    // Generate personalized interview questions

    @PostMapping(
            value = "/generate",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> generateInterview(

            @RequestBody Map<String, Object> request) {

        return ResponseEntity.ok()

                .contentType(MediaType.APPLICATION_JSON)

                .body(
                        interviewService.generateInterview(
                                request
                        )
                );

    }

}

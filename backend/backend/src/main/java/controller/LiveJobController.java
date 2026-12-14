
package com.careerlens.backend.controller;

import com.careerlens.backend.service.LiveJobService;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/live-jobs")
public class LiveJobController {

    private final LiveJobService liveJobService;

    public LiveJobController(
            LiveJobService liveJobService) {

        this.liveJobService = liveJobService;
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>>
    getConfigurationStatus() {

        return ResponseEntity.ok(
                liveJobService.getConfigurationStatus()
        );
    }

    @GetMapping(
            value = "/search",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> searchJobs(

            @RequestParam String keyword,

            @RequestParam(defaultValue = "")
            String location,

            @RequestParam(defaultValue = "all")
            String jobType,

            @RequestParam(defaultValue = "1")
            int page) {

        String response = liveJobService.searchJobs(
                keyword,
                location,
                jobType,
                page
        );

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_JSON)
                .body(response);
    }
}
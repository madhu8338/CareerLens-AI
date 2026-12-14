package com.careerlens.backend.dto;

public record AuthResponse(
    String token,
    String name,
    String email,
    String role
) {}
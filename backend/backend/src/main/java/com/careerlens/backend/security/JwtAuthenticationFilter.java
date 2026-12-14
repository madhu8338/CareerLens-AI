package com.careerlens.backend.security;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import com.careerlens.backend.repository.UserRepository;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String header = request.getHeader("Authorization");

        System.out.println("JWT Filter invoked");

        if (header != null && header.startsWith("Bearer ")) {

            System.out.println("Bearer token received");

            try {
                String token = header.substring(7).trim();

                String email = jwtService.extractEmail(token);

                System.out.println("JWT verification successful");

                var user = userRepository.findByEmail(email);

                if (user.isPresent()) {

                    var currentUser = user.get();

                    var authentication =
                        new UsernamePasswordAuthenticationToken(
                            currentUser.getEmail(),
                            null,
                            List.of(
                                new SimpleGrantedAuthority(
                                    "ROLE_" + currentUser.getRole()
                                )
                            )
                        );

                    SecurityContext context =
                        SecurityContextHolder.createEmptyContext();

                    context.setAuthentication(authentication);

                    SecurityContextHolder.setContext(context);

                    System.out.println(
                        "User authentication successful"
                    );

                } else {
                    System.out.println("User not found");
                }

            } catch (JwtException | IllegalArgumentException e) {

                System.out.println(
                    "JWT Error: " + e.getClass().getSimpleName()
                );

                SecurityContextHolder.clearContext();
            }

        } else {
            System.out.println("Bearer token missing");
        }

        filterChain.doFilter(request, response);
    }
}
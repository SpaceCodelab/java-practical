package com.lab.auth.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {

    @GetMapping("/dashboard")
    public Map<String, String> dashboard() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        String role = auth.getAuthorities().stream()
                .map(auth1 -> auth1.getAuthority())
                .reduce((a, b) -> a + ", " + b)
                .orElse("");

        return Map.of(
                "message", "Welcome to the dashboard, " + username + "!",
                "username", username,
                "role", role
        );
    }
}
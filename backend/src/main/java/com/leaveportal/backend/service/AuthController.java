package com.leaveportal.backend.controller;

import com.leaveportal.backend.model.User;
import com.leaveportal.backend.service.UserService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthController(UserService userService) { this.userService = userService; }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        user.setRole("ROLE_USER");
        return userService.save(user);
    }

    // For MVP simple login: check email + password and return user (we'll add JWT later).
    @PostMapping("/login")
    public User login(@RequestBody User login) {
        return userService.findByEmail(login.getEmail())
                .filter(u -> passwordEncoder.matches(login.getPasswordHash(), u.getPasswordHash()))
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }
}

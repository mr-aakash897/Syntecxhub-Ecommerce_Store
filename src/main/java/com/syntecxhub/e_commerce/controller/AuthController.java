package com.syntecxhub.e_commerce.controller;

import com.syntecxhub.e_commerce.dto.LoginRequest;
import com.syntecxhub.e_commerce.dto.RegisterRequest;
import com.syntecxhub.e_commerce.entity.User;
import com.syntecxhub.e_commerce.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String token = authService.login(request);
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        return ResponseEntity.ok(response);
    }

    // THE IDENTITY FIX: Returns current user info based on JWT
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body("Not Authenticated");
        User user = authService.loadUserEntityByUsername(principal.getName());

        Map<String, Object> userData = new HashMap<>();
        userData.put("username", user.getUsername());
        userData.put("roles", user.getRoles());
        return ResponseEntity.ok(userData);
    }
}
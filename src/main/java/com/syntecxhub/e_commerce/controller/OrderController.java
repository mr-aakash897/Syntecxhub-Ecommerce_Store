package com.syntecxhub.e_commerce.controller;

import com.syntecxhub.e_commerce.entity.Order;
import com.syntecxhub.e_commerce.entity.User;
import com.syntecxhub.e_commerce.service.AuthService;
import com.syntecxhub.e_commerce.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
public class OrderController {
    @Autowired private OrderService orderService;
    @Autowired private AuthService authService;

    // 1. Existing Checkout
    @PostMapping("/api/user/checkout")
    public ResponseEntity<?> checkout(Principal principal) {
        User user = authService.loadUserEntityByUsername(principal.getName());
        return ResponseEntity.ok(orderService.checkout(user));
    }

    // 2. NEW: Fetch history for the logged-in user
    @GetMapping("/api/user/orders")
    public ResponseEntity<?> getMyOrders(Principal principal) {
        User user = authService.loadUserEntityByUsername(principal.getName());
        return ResponseEntity.ok(orderService.getUserOrders(user));
    }

    // 3. Existing Admin view
    @GetMapping("/api/admin/orders")
    public ResponseEntity<?> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
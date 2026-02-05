package com.syntecxhub.e_commerce.controller;

import com.syntecxhub.e_commerce.entity.User;
import com.syntecxhub.e_commerce.service.AuthService;
import com.syntecxhub.e_commerce.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/user/cart")
public class CartController {

    @Autowired private CartService cartService;
    @Autowired private AuthService authService;

    @GetMapping
    public ResponseEntity<?> getCart(Principal principal) {
        User user = authService.loadUserEntityByUsername(principal.getName());
        return ResponseEntity.ok(cartService.getCart(user));
    }

    @PostMapping("/add/{productId}")
    public ResponseEntity<?> addToCart(@PathVariable Long productId, @RequestParam Integer qty, Principal principal) {
        User user = authService.loadUserEntityByUsername(principal.getName());
        return ResponseEntity.ok(cartService.addToCart(productId, qty, user));
    }

    // 1. Update Quantity
    @PutMapping("/update/{cartItemId}")
    public ResponseEntity<?> updateQuantity(@PathVariable Long cartItemId, @RequestParam Integer qty) {
        // Basic logic: Find item, change qty, save. (Assuming service handles this)
        return ResponseEntity.ok(cartService.updateQuantity(cartItemId, qty));
    }

    // 2. Remove Item
    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long cartItemId) {
        cartService.removeItem(cartItemId);
        return ResponseEntity.ok("Item removed");
    }
}
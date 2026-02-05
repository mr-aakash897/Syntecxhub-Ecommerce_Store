package com.syntecxhub.e_commerce.service;

import com.syntecxhub.e_commerce.entity.*;
import com.syntecxhub.e_commerce.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CartService {
    @Autowired private CartRepository cartRepository;
    @Autowired private ProductRepository productRepository;

    public List<CartItem> getCart(User user) { return cartRepository.findByUser(user); }

    public CartItem addToCart(Long productId, Integer qty, User user) {
        Product p = productRepository.findById(productId).orElseThrow();
        CartItem item = new CartItem(null, p, user, qty);
        return cartRepository.save(item);
    }

    @Transactional public void clearCart(User user) { cartRepository.deleteByUser(user); }

    public CartItem updateQuantity(Long id, Integer qty) {
        CartItem item = cartRepository.findById(id).orElseThrow();
        item.setQuantity(qty);
        return cartRepository.save(item);
    }

    public void removeItem(Long id) {
        cartRepository.deleteById(id);
    }
}
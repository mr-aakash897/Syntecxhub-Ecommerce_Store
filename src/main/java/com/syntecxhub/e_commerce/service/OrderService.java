package com.syntecxhub.e_commerce.service;

import com.syntecxhub.e_commerce.entity.*;
import com.syntecxhub.e_commerce.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {
    @Autowired private OrderRepository orderRepository;
    @Autowired private CartService cartService;
    @Autowired private ProductRepository productRepository;

    @Transactional
    public Order checkout(User user) {
        List<CartItem> items = cartService.getCart(user);
        double total = items.stream().mapToDouble(i -> i.getProduct().getPrice() * i.getQuantity()).sum();

        // Stock reduction logic
        for(CartItem item : items) {
            Product p = item.getProduct();
            p.setStockQuantity(p.getStockQuantity() - item.getQuantity());
            productRepository.save(p);
        }

        Order order = new Order(null, user, total, "COMPLETED", LocalDateTime.now());
        cartService.clearCart(user);
        return orderRepository.save(order);
    }
    // Inside OrderService class...

    public List<Order> getUserOrders(User user) {
        // This calls the repository method we created earlier
        return orderRepository.findByUser(user);
    }

    public List<Order> getAllOrders() { return orderRepository.findAll(); }
}
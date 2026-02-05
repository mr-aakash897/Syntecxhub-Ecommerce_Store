package com.syntecxhub.e_commerce.repository;

import com.syntecxhub.e_commerce.entity.CartItem;
import com.syntecxhub.e_commerce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CartRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUser(User user);
    void deleteByUser(User user);
    // Needed to fix the product deletion error
    void deleteByProductId(Long productId);
}
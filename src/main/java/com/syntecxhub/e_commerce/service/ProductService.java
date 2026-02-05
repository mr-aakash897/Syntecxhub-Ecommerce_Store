package com.syntecxhub.e_commerce.service;

import com.syntecxhub.e_commerce.dto.ProductRequest;
import com.syntecxhub.e_commerce.entity.Product;
import com.syntecxhub.e_commerce.repository.CartRepository;
import com.syntecxhub.e_commerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ProductService {
    @Autowired private ProductRepository productRepository;
    @Autowired private CartRepository cartRepository;

    public List<Product> getAllProducts() { return productRepository.findAll(); }

    public Product addProduct(ProductRequest req) {
        Product p = new Product(null, req.getName(), req.getDescription(), req.getPrice(), req.getStockQuantity(), req.getImageUrl());
        return productRepository.save(p);
    }

    @Transactional
    public void deleteProduct(Long id) {
        // Fix: Delete from all carts before deleting product to avoid SQL Integrity error
        cartRepository.deleteByProductId(id);
        productRepository.deleteById(id);
    }
}
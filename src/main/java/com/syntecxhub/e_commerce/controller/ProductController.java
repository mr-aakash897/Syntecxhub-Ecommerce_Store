package com.syntecxhub.e_commerce.controller;

import com.syntecxhub.e_commerce.dto.ProductRequest;
import com.syntecxhub.e_commerce.entity.Product;
import com.syntecxhub.e_commerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ProductController {

    @Autowired private ProductService productService;

    @GetMapping("/api/products")
    public List<Product> getAll() {
        return productService.getAllProducts();
    }

    @PostMapping("/api/admin/products")
    public ResponseEntity<Product> add(@RequestBody ProductRequest request) {
        return ResponseEntity.ok(productService.addProduct(request));
    }

    @DeleteMapping("/api/admin/products/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok("Product Deleted Successfully");
    }
}
package com.syntecxhub.e_commerce.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "products")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private Double price;
    private Integer stockQuantity;
    // Inside Product.java
    @Column(columnDefinition = "LONGTEXT") // This allows massive strings like Base64
    private String imageUrl;
}
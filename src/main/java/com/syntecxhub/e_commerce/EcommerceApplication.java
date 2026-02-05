package com.syntecxhub.e_commerce;

import com.syntecxhub.e_commerce.entity.Product;
import com.syntecxhub.e_commerce.entity.Role;
import com.syntecxhub.e_commerce.entity.User;
import com.syntecxhub.e_commerce.repository.ProductRepository;
import com.syntecxhub.e_commerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@SpringBootApplication
public class EcommerceApplication {

	public static void main(String[] args) {
		SpringApplication.run(EcommerceApplication.class, args);
	}

	@Bean
	CommandLineRunner initDatabase(UserRepository userRepository,
								   ProductRepository productRepository,
								   PasswordEncoder passwordEncoder) {
		return args -> {
			// 1. SEED ROLES & ADMIN
			if (userRepository.findByUsername("admin").isEmpty()) {
				User admin = new User();
				admin.setUsername("admin");
				admin.setEmail("admin@novastore.com");
				admin.setPassword(passwordEncoder.encode("admin123"));

				Set<Role> roles = new HashSet<>();
				roles.add(Role.ROLE_ADMIN);
				roles.add(Role.ROLE_USER);
				admin.setRoles(roles);
				userRepository.save(admin);
				System.out.println("✨ NovaStore Admin Seeded: admin / admin123");
			}

			// 2. SEED DEFAULT USER
			if (userRepository.findByUsername("user").isEmpty()) {
				User user = new User();
				user.setUsername("user");
				user.setEmail("user@novastore.com");
				user.setPassword(passwordEncoder.encode("user123"));
				user.setRoles(new HashSet<>(Collections.singletonList(Role.ROLE_USER)));
				userRepository.save(user);
				System.out.println("👤 Default User Seeded: user / user123");
			}

			// 3. SEED EXPANDED PRODUCT CATALOG (NovaStore Gen-Z Collection)
			if (productRepository.count() == 0) {
				productRepository.saveAll(List.of(
						new Product(null, "Nebula Smartwatch", "AMOLED Display, 14-day battery, Oxygen sensor.", 199.99, 50, "https://images.unsplash.com/photo-1523275335684-37898b6baf30"),
						new Product(null, "Pulse Wireless Mouse", "Ultra-lightweight 60g design, 26K DPI pro gaming.", 79.99, 45, "https://images.unsplash.com/photo-1527698266440-12104e498b76"),
						new Product(null, "Stealth Tech Backpack", "Water-resistant, anti-theft hidden pockets.", 110.00, 25, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"),
						new Product(null, "Horizon Earbuds", "Transparent aesthetic, active noise cancelling.", 129.99, 60, "https://images.unsplash.com/photo-1590658268037-6bf12165a8df"),
						new Product(null, "Prism MagSafe Case", "Iridescent drop-tested protection.", 35.00, 150, "https://images.unsplash.com/photo-1603313011101-31c72ee782a1"),
						new Product(null, "Velocity Pro Controller", "Hall-effect joysticks, customizable RGB trim.", 65.00, 15, "https://images.unsplash.com/photo-1600080972464-8e5f35802117"),
						new Product(null, "Matrix XL Desk Mat", "Spill-proof micro-woven fabric grid design.", 24.50, 80, "https://images.unsplash.com/photo-1616627561839-074385245ff6"),
						new Product(null, "Quantum VR Headset", "Standalone VR with 4K and haptic tracking.", 499.00, 10, "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac"),
						new Product(null, "Gravity Phone Stand", "Solid aluminum build, 360-degree rotation.", 18.99, 200, "https://images.unsplash.com/photo-1586105251261-72a756497a11"),
						new Product(null, "Zenith Mirror Camera", "Retro-vibe digital camera with 4K vlogging.", 350.00, 8, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32")
				));
				System.out.println("🚀 NovaStore Catalog Seeded with 10 Premium Items!");
			}
		};
	}
}
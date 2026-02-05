# 🌌 NovaStore | Syntecxhub-Ecommerce_Store

**NovaStore** is a premium, high-performance digital marketplace featuring a cutting-edge Glassmorphism UI. Built with a robust Java Spring Boot backend and an interactive Vanilla JavaScript frontend, it provides a complete ecosystem for modern retail—from organic morphing animations to secure JWT-protected transactions.<br>
![alt text](https://img.shields.io/badge/Java-17+-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![alt text](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![alt text](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![alt text](https://img.shields.io/badge/JWT-JSON_Web_Token-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white)
![alt text](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🚀 Core Features

### 🛡️ Security & Authentication
- **Stateless JWT Auth:** Secure JSON Web Token implementation for session management.
- **RBAC (Role-Based Access Control):** Granular permissions for USER and ADMIN roles.
- **BCrypt Encryption:** Industry-standard password hashing.
- **Identity Persistence:** Modern /api/auth/me endpoint for dynamic UI state syncing.

### 🛍️ Shopping Experience
- **Fluid Catalog:** Real-time product search and price filtering logic.
- **Advanced Cart:** Dynamic quantity management, real-time total calculation, and item removal.
- **Transactional Checkout:** Atomic order processing with automatic inventory reduction.
- **Order History:** Personalized user dashboard for tracking past purchases.

### 🛠️ Admin Dashboard
- **Inventory Control:** Complete CRUD for products with support for long Base64/URL image assets.
- **Order Monitoring:** Global visibility into customer purchases and store performance.
- **Low Stock Alerts:** Visual indicators for inventory management.

### 🌓 Design System
- **Glassmorphism:** Frosted glass effect with high-quality blur filters.
- **Liquid Blobs:** Organic, animated mesh-gradient background for a premium feel.
- **Theme Engine:** Zero-flash, persistent Light/Dark mode transitions via local storage.

---

## 📂 Project Structure

```
src/main/java/com/syntecxhub/e_commerce
├── config          # Security, JWT Util, and Filter logic
├── controller      # REST API Controllers (Auth, Cart, Products, Orders)
├── dto             # Data Transfer Objects (Requests/Responses)
├── entity          # JPA Database Models (User, Role, Product, etc.)
├── repository      # JPA Data Access Interfaces
├── service         # Business Logic Layer (Auth, Product, Order services)
└── EcommerceApplication.java

src/main/resources/static
├── css             # Modular design (base, theme, layout, components)
├── js              # Vanilla JS modules (theme, auth, cart, admin)
├── admin.html      
├── cart.html
├── index.html
├── login.html
└── register.html      
```
---

## ⚙️ Local Setup Instructions
**1. Database Configuration**<br>
   Create a database named ecommerce_db in MySQL and run the following command to ensure large image support:
   ```
   SQL
   CREATE DATABASE ecommerce_db;
   USE ecommerce_db;
   ALTER TABLE products MODIFY image_url LONGTEXT;
   ```
**2. Application Properties**<br>
   Update ```src/main/resources/application.properties``` with your MySQL credentials:
   ```
   Properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
   spring.datasource.username=root
   spring.datasource.password=your_password

   # Ensure this secret is at least 32 characters
   app.jwt.secret=novastore_ultra_secure_long_secret_key_2024_placement_project
```
**3. Execution**<br>
   Run the application using the Maven wrapper in your VS Code / IntelliJ terminal:
   ```
   Powershell
   .\mvnw.cmd spring-boot:run
   ```
   Access the application at: ```http://localhost:8080/index.html```

---

## 🔑 Default Credentials (Auto-Seeded)
|Role |	Username |	Password |
|------|---------|------------|
|Admin |	`admin` |	`admin123` |
|User |	`user` |	`user123` |


---

## ⬆️ How to Push to GitHub (Step-by-Step)

### Follow these steps to upload your project to GitHub:<br>
**1. Initialize Git:**
 ```
 Bash
 git init
 ```
 **2.Add & Commit:**
 ```
 Bash
 git add .
 git commit -m "Initial Commit: NovaStore Full Stack V1.0"
 ```
**3.Rename Branch:**
 ```
 Bash
 git branch -M main
 ```
**4.Connect to Remote Repository:**<br>
 (Replace ```YOUR_USERNAME``` with your actual GitHub username)
 ```
 Bash
 git remote add origin https://github.com/YOUR_USERNAME/NovaStore.git
 ```
**5.Push Code:**
 ```
 Bash
 git push -u origin main
 ```
---

## 📦 Production Deployment
 **Generate Executable JAR:**
 ```
 Bash
 .\mvnw.cmd clean package -DskipTests
 ```
 **Run Production Build:**
 ```
 Bash
 java -jar target/e-commerce-0.0.1-SNAPSHOT.jar
```
---

## 👨‍💻 Author
Developed by Aakash Chouhan
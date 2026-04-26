package com.shopflow.admin;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * ShopFlow Admin Service — Back-office, user management, audit logs.
 *
 * Language: Java 17 / Spring Boot 3
 * Port: 5002
 *
 * OUT OF SCOPE for Bulk Retry (Exercises 4 and 5).
 * Admin tooling does not participate in the automated retry flow.
 * Admin users can VIEW retry status via the orders service API.
 */
@SpringBootApplication
public class AdminApplication {
    public static void main(String[] args) {
        SpringApplication.run(AdminApplication.class, args);
    }
}

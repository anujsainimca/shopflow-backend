package com.shopflow.catalog;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * ShopFlow Catalog Service — Product catalogue, search, and pricing rules.
 *
 * Language: Java 17 / Spring Boot 3
 * Port: 5001
 *
 * OUT OF SCOPE for Bulk Retry (Exercises 4 and 5).
 * Product data does not change during a retry — prices and SKUs
 * are already captured in the original order's line items.
 *
 * This service exists in the lab for you to observe during Exercise 2
 * (understanding what's OUT of scope for the Bulk Retry feature).
 */
@SpringBootApplication
public class CatalogApplication {
    public static void main(String[] args) {
        SpringApplication.run(CatalogApplication.class, args);
    }
}

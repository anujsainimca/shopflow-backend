package com.shopflow.catalog.model;

import java.math.BigDecimal;
import java.time.Instant;

/**
 * Product domain model for ShopFlow catalog.
 * Prices are stored in GBP pence to avoid floating point issues.
 */
public class Product {
    private String id;
    private String sku;
    private String name;
    private String description;
    private long   priceGbpPence;
    private String category;
    private boolean available;
    private Instant createdAt;
    private Instant updatedAt;

    // Getters and setters omitted for brevity — would be full Lombok in production
    public String getId()          { return id; }
    public String getSku()         { return sku; }
    public String getName()        { return name; }
    public long   getPriceGbpPence(){ return priceGbpPence; }
    public boolean isAvailable()   { return available; }
}

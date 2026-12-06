package com.kdexpress.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "members")
public class ServiceMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "member_number", nullable = true, length = 80)
    private String memberNumber;
    @Column(name = "customer_name", nullable = false, length = 160)
    private String customerName;
    @Column(nullable = false, length = 80)
    private String phone;
    @Column(nullable = false, length = 500)
    private String address;
    @Column(name = "product_url", nullable = false, length = 800)
    private String productUrl;
    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public String getMemberNumber() { return memberNumber; }
    public void setMemberNumber(String memberNumber) { this.memberNumber = memberNumber; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getProductUrl() { return productUrl; }
    public void setProductUrl(String productUrl) { this.productUrl = productUrl; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}

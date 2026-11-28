package com.example.videomanagement.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;

import java.util.List;

@Entity
@Table(name = "services")
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long serviceId;

    @Column(nullable = false)
    private String serviceName;

    @ManyToMany(mappedBy = "services")
    @JsonIgnore
    private List<Video> videos;

    // 配信サービスIDを取得
    public Long getServiceId() {
        return serviceId;
    }

    // 配信サービス名を取得
    public String getServiceName() {
        return serviceName;
    }

    // 配信サービス名を設定
    public void setServiceName(String serviceName) {
        this.serviceName = serviceName;
    }
}
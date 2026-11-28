package com.example.videomanagement.service;

import com.example.videomanagement.repository.ServiceRepository;
import com.example.videomanagement.entity.Service;

import java.util.List;

@org.springframework.stereotype.Service
public class ServiceService {

    private final ServiceRepository serviceRepository;

    // コンストラクタ: ServiceRepositoryを受け取る
    public ServiceService(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    // 配信サービス一覧を取得
    public List<Service> getAllServices() {
        return serviceRepository.findAll();
    }

    // 配信サービスを新規登録
    public Service saveService(Service service) {
        return serviceRepository.save(service);
    }
}
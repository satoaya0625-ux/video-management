package com.example.videomanagement.controller;

import com.example.videomanagement.entity.Service;
import com.example.videomanagement.service.ServiceService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    // 配信サービス一覧を取得
    @GetMapping("/api/services")
    public List<Service> getAllServices() {
        return serviceService.getAllServices();
    }

    // 配信サービスを新規登録
    @PostMapping("/api/services")
    public Service createService(@RequestBody Service service) {
        return serviceService.saveService(service);
    }
}
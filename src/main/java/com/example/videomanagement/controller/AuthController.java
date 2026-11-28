package com.example.videomanagement.controller;

import com.example.videomanagement.entity.User;
import com.example.videomanagement.service.AuthService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request,
            HttpSession session) {

        String loginId = request.get("loginId");
        String password = request.get("password");

        User user = authService.login(loginId, password);

        if (user == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "ログインIDまたはパスワードが違います"));
        }

        session.setAttribute("userId", user.getUserId());

        return ResponseEntity.ok(
                Map.of("message", "ログインに成功しました")
        );
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {

        session.invalidate();

        return ResponseEntity.ok(
                Map.of("message", "ログアウトしました")
        );
    }
}
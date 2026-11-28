package com.example.videomanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(nullable = false, unique = true, length = 16)
    private String loginId;

    @Column(nullable = false)
    private String password;

    // ユーザーIDを取得
    public Long getUserId() {
        return userId;
    }

    // ログインIDを取得
    public String getLoginId() {
        return loginId;
    }

    // ログインIDを設定
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    // パスワードを取得
    public String getPassword() {
        return password;
    }

    // パスワードを設定
    public void setPassword(String password) {
        this.password = password;
    }
}
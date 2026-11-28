package com.example.videomanagement.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name ="videos")
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long videoId;

    // 動画の所有ユーザー
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToMany
    @JoinTable(
            name = "video_services",
            joinColumns = @JoinColumn(name = "video_id"),
            inverseJoinColumns = @JoinColumn(name = "service_id")
    )
    private List<Service> services;

    @Column(nullable = false)
    private String title;

    private String genre;

    private String viewingStatus;

    private LocalDate viewingDeadline;

    @Column(length = 200)
    private String memo;

    // 配信サービスを設定
    public void setServices(List<Service> services) {
        this.services = services;
    }

    // タイトルを取得
    public String getTitle() {
        return title;
    }

    // タイトルを設定
    public void setTitle(String title) {
        this.title = title;
    }

    // ジャンルを取得
    public String getGenre() {
        return genre;
    }

    // ジャンルを設定
    public void setGenre(String genre) {
        this.genre = genre;
    }

    // 視聴状況を取得
    public String getViewingStatus() {
        return viewingStatus;
    }

    // 視聴状況を設定
    public void setViewingStatus(String viewingStatus) {
        this.viewingStatus = viewingStatus;
    }

    // 視聴期限を取得
    public LocalDate getViewingDeadline() {
        return viewingDeadline;
    }

    // 視聴期限を設定
    public void setViewingDeadline(LocalDate viewingDeadline) {
        this.viewingDeadline = viewingDeadline;
    }

    // メモを取得
    public String getMemo() {
        return memo;
    }

    // メモを設定
    public void setMemo(String memo) {
        this.memo = memo;
    }

    // 動画IDを取得
    public Long getVideoId() {
        return videoId;
    }

    // 配信サービス一覧を取得
    public List<Service> getServices() {
        return services;
    }

    // 所有ユーザーを取得
    public User getUser() {
        return user;
    }

    // 所有ユーザーを設定
    public void setUser(User user) {
        this.user = user;
    }
}

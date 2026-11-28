package com.example.videomanagement.repository;

import com.example.videomanagement.entity.Video;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VideoRepository extends JpaRepository<Video, Long> {
    // ユーザーIDに紐づく動画を取得
    List<Video> findByUserUserId(Long userId);
    // 動画IDとユーザーIDで動画を取得
    Optional<Video> findByVideoIdAndUserUserId(Long videoId, Long userId);
}


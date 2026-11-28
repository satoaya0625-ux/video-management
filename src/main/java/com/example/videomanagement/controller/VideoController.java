package com.example.videomanagement.controller;

import com.example.videomanagement.entity.Video;
import com.example.videomanagement.service.VideoService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class VideoController {

    private final VideoService videoService;

    public VideoController(VideoService videoService) {
        this.videoService = videoService;
    }

    // ログイン中のユーザーIDを取得
    private Long getUserId(HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "ログインしてください"
            );
        }

        return userId;
    }

    // ユーザーごとの動画一覧を取得
    @GetMapping("/api/videos")
    public List<Video> getAllVideos(HttpSession session) {
        Long userId = getUserId(session);

        return videoService.getAllVideos(userId);
    }

    // 動画の詳細を取得
    @GetMapping("/api/videos/{videoId}")
    public Video getVideoById(
            @PathVariable Long videoId,
            HttpSession session) {

        Long userId = getUserId(session);

        return videoService.getVideoById(videoId, userId);
    }

    // 動画を新規登録
    @PostMapping("/api/videos")
    public Video createVideo(
            @RequestBody Video video,
            @RequestParam(required = false) List<Long> serviceIds,
            HttpSession session) {

        Long userId = getUserId(session);

        return videoService.saveVideo(video, serviceIds, userId);
    }

    // 動画情報を更新
    @PutMapping("/api/videos/{videoId}")
    public Video updateVideo(
            @PathVariable Long videoId,
            @RequestBody Video video,
            @RequestParam(required = false) List<Long> serviceIds,
            HttpSession session) {

        Long userId = getUserId(session);

        return videoService.updateVideo(
                videoId,
                video,
                serviceIds,
                userId
        );
    }

    // 動画を削除
    @DeleteMapping("/api/videos/{videoId}")
    public void deleteVideo(
            @PathVariable Long videoId,
            HttpSession session) {

        Long userId = getUserId(session);

        videoService.deleteVideo(videoId, userId);
    }
}
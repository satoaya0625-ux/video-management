package com.example.videomanagement.service;

import com.example.videomanagement.entity.Video;
import com.example.videomanagement.entity.Service;
import com.example.videomanagement.repository.ServiceRepository;
import com.example.videomanagement.repository.VideoRepository;
import com.example.videomanagement.entity.User;
import com.example.videomanagement.repository.UserRepository;

import java.util.List;

@org.springframework.stereotype.Service
public class VideoService {

   private final VideoRepository videoRepository;
   private final ServiceRepository serviceRepository;
    private final UserRepository userRepository;

   // コンストラクタ：Repositoryを受け取る
   public VideoService(
           VideoRepository videoRepository,
           ServiceRepository serviceRepository,
           UserRepository userRepository) {

       this.videoRepository = videoRepository;
       this.serviceRepository = serviceRepository;
       this.userRepository = userRepository;
   }

   // 動画一覧を取得
   public List<Video> getAllVideos(Long userId) {
       return videoRepository.findByUserUserId(userId);
   }

   // 動画IDを指定して詳細を取得
   public Video getVideoById(Long videoId, Long userId) {
       return videoRepository.findByVideoIdAndUserUserId(videoId, userId)
               .orElseThrow(() -> new IllegalArgumentException("動画が見つかりません"));
   }

  // 動画を新規登録
  public Video saveVideo(Video video, List<Long> serviceIds, Long userId) {
      List<Service> services = validateAndGetServices(video, serviceIds);

      User user = userRepository.findById(userId)
              .orElseThrow(() -> new IllegalArgumentException("ユーザーが見つかりません"));

      video.setServices(services);
      video.setUser(user);

      return videoRepository.save(video);
  }

  // 動画情報を更新
  public Video updateVideo(Long videoId, Video video, List<Long> serviceIds, Long userId) {
      Video existingVideo = videoRepository.findByVideoIdAndUserUserId(videoId, userId)
              .orElseThrow(() -> new IllegalArgumentException("動画が見つかりません"));
      List<Service> services = validateAndGetServices(video, serviceIds);

      existingVideo.setTitle(video.getTitle());
      existingVideo.setGenre(video.getGenre());
      existingVideo.setViewingStatus(video.getViewingStatus());
      existingVideo.setViewingDeadline(video.getViewingDeadline());
      existingVideo.setMemo(video.getMemo());
      existingVideo.setServices(services);

      return videoRepository.save(existingVideo);
  }

  // 動画を削除
  public void deleteVideo(Long videoId, Long userId) {
      Video video = videoRepository.findByVideoIdAndUserUserId(videoId, userId)
              .orElseThrow(() -> new IllegalArgumentException("動画が見つかりません"));

       videoRepository.delete(video);
  }

  // タイトル・配信サービス・視聴状況の入力チェック
  private List<Service> validateAndGetServices(Video video, List<Long> serviceIds) {

        // タイトルチェック
        if (video.getTitle() == null || video.getTitle().isBlank()) {
            throw new IllegalArgumentException("タイトルは必須です");
        }
        video.setTitle(video.getTitle().trim());

        // メモの文字数チェック
        if (video.getMemo() != null && video.getMemo().length() > 200) {
            throw new IllegalArgumentException("メモは200文字以内で入力してください");
        }

        // 配信サービスチェック
        if (serviceIds == null || serviceIds.isEmpty()) {
            throw new IllegalArgumentException("配信サービスは必須です");
        }

        // 配信サービスの重複チェック
        if (serviceIds.size() != serviceIds.stream().distinct().count()) {
            throw new IllegalArgumentException("配信サービスが重複しています");
        }

        // 配信サービスIDの存在チェック
        List<Service> services = serviceRepository.findAllById(serviceIds);

        if (services.size() != serviceIds.stream().distinct().count()) {
            throw new IllegalArgumentException("存在しない配信サービスが含まれています");
        }

        // 視聴状況チェック
        validateViewingStatus(video.getViewingStatus());

        return services;
    }

  // 視聴状況が許可された値か確認
  private void validateViewingStatus(String viewingStatus) {
       if (viewingStatus != null &&
               !List.of("未視聴", "視聴中", "視聴済み").contains(viewingStatus)) {
         throw new IllegalArgumentException("視聴状況が正しくありません");
       }
  }
}

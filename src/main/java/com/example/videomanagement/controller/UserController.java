package com.example.videomanagement.controller;

import com.example.videomanagement.entity.User;
import com.example.videomanagement.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ユーザー登録
    @PostMapping
    public ResponseEntity<Map<String, String>> register(
            @RequestBody Map<String, String> request) {

        String loginId = request.get("loginId");
        String password = request.get("password");

        // ログインIDの入力チェック
        if (loginId == null || !loginId.matches("^[a-zA-Z0-9]{1,16}$")) {
            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message",
                            "ログインIDは半角英数字16文字以内で入力してください"
                    ));
        }

        // パスワードの入力チェック
        if (password == null || !password.matches("^[\\x21-\\x7E]{8,16}$")) {
            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message",
                            "パスワードは半角英数字・記号8〜16文字で入力してください"
                    ));
        }

        // ログインIDの重複チェック
        if (userRepository.findByLoginId(loginId).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of(
                            "message",
                            "このログインIDは既に使用されています"
                    ));
        }

        // ユーザー情報を登録
        User user = new User();
        user.setLoginId(loginId);
        user.setPassword(passwordEncoder.encode(password));

        userRepository.save(user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "ユーザー登録に成功しました"));
    }
}
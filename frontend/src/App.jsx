import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

/**
 * @typedef {Object} Service
 * @property {number|string} serviceId
 * @property {string} serviceName
 */

/**
 * @typedef {Object} Video
 * @property {number|string} videoId
 * @property {string} title
 * @property {Service[]} services
 * @property {string} [genre]
 * @property {string} [viewingStatus]
 * @property {string} [viewingDeadline]
 * @property {string} [memo]
 */

// =========================
// 新規ユーザー登録
// =========================

function UserRegister() {
    const navigate = useNavigate();

    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleRegister = async () => {
        if (!loginId.trim()) {
            alert("ログインIDを入力してください");
            return;
        }

        if (!/^[a-zA-Z0-9]{1,16}$/.test(loginId)) {
            alert("ログインIDは半角英数字16文字以内で入力してください");
            return;
        }

        if (!password) {
            alert("パスワードを入力してください");
            return;
        }

        if (!/^[\x21-\x7E]{8,16}$/.test(password)) {
            alert("パスワードは半角英数字・記号の8〜16文字で入力してください");
            return;
        }

        if (password !== confirmPassword) {
            alert("パスワードが一致しません");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ loginId, password }),
            });

            if (response.status === 409) {
                alert("このログインIDは既に使用されています");
                return;
            }

            if (!response.ok) {
                alert("ユーザー登録に失敗しました");
                return;
            }

            const data = await response.json();
            alert(data.message || "ユーザー登録が完了しました");
            navigate("/login");
        } catch (error) {
            console.error("ユーザー登録エラー:", error);
            alert("通信エラーが発生しました。時間をおいて再度お試しください。");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-icon">
                    <span>▶</span>
                </div>

                <h1>動画管理アプリ</h1>
                <h2>新規ユーザー登録</h2>

                <div className="login-form">
                    <div className="login-input-group">
                        <label>ID</label>
                        <input
                            type="text"
                            value={loginId}
                            onChange={e => setLoginId(e.target.value)}
                            maxLength={16}
                            placeholder="IDを入力"
                        />
                    </div>

                    <div className="login-input-group">
                        <label>パスワード</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            maxLength={16}
                            placeholder="パスワードを入力"
                        />
                    </div>

                    <div className="login-input-group">
                        <label>パスワード（確認）</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            maxLength={16}
                            placeholder="もう一度入力"
                        />
                    </div>

                    <button
                        className="login-button"
                        type="button"
                        onClick={handleRegister}
                    >
                        登録
                    </button>

                    <div className="register-area">
                        <button
                            className="register-link"
                            type="button"
                            onClick={() => navigate("/login")}
                        >
                            ログイン画面に戻る
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// =========================
// ログイン画面
// =========================

function Login() {
    const navigate = useNavigate();

    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        if (!loginId.trim()) {
            alert("ログインIDを入力してください");
            return;
        }

        if (!/^[a-zA-Z0-9]{1,16}$/.test(loginId)) {
            alert("ログインIDは半角英数字16文字以内で入力してください");
            return;
        }

        if (!password) {
            alert("パスワードを入力してください");
            return;
        }

        if (!/^[\x21-\x7E]{8,16}$/.test(password)) {
            alert("パスワードは半角英数字・記号の8〜16文字で入力してください");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/login", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ loginId, password }),
            });

            if (!response.ok) {
                alert("ログインIDまたはパスワードが違います");
                return;
            }

            const data = await response.json();
            alert(data.message || "ログインしました");
            navigate("/videos");
        } catch (error) {
            console.error("ログインエラー:", error);
            alert("通信エラーが発生しました。時間をおいて再度お試しください。");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-icon">
                    <span>▶</span>
                </div>

                <h1>動画管理アプリ</h1>
                <h2>ログイン</h2>

                <div className="login-form">
                    <div className="login-input-group">
                        <label>ログインID</label>
                        <input
                            type="text"
                            value={loginId}
                            onChange={e => setLoginId(e.target.value)}
                            maxLength={16}
                            placeholder="ログインIDを入力"
                        />
                    </div>

                    <div className="login-input-group">
                        <label>パスワード</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            maxLength={16}
                            placeholder="パスワードを入力"
                        />
                    </div>

                    <button
                        className="login-button"
                        type="button"
                        onClick={handleLogin}
                    >
                        ログイン
                    </button>

                    <div className="register-area">
                        <span>初めての方はこちら</span>

                        <button
                            className="register-link"
                            type="button"
                            onClick={() => navigate("/register")}
                        >
                            新規ユーザー登録
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// =========================
// 動画一覧画面
// =========================

function VideoList() {
    const navigate = useNavigate();

    const [videos, setVideos] = useState([]);
    const [services, setServices] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const [selectedService, setSelectedService] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");

    const itemsPerPage = 20;

    // 絞り込み
    const filteredVideos = videos.filter(video => {
        const serviceMatch =
            !selectedService ||
            (video.services || []).some(
                service => service.serviceName === selectedService
            );

        const genreMatch =
            !selectedGenre || video.genre === selectedGenre;

        const statusMatch =
            !selectedStatus || video.viewingStatus === selectedStatus;

        return serviceMatch && genreMatch && statusMatch;
    });

    // ページ切り替え
    const totalPages = Math.max(
        1,
        Math.ceil(filteredVideos.length / itemsPerPage)
    );

    const paginatedVideos = filteredVideos.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedService, selectedGenre, selectedStatus]);

    // 動画一覧取得
    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/videos",
                    { credentials: "include" }
                );

                if (response.status === 401) {
                    navigate("/login");
                    return;
                }

                if (!response.ok) {
                    console.error("動画一覧の取得に失敗しました");
                    return;
                }

                const data = await response.json();
                setVideos(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("動画一覧取得エラー:", error);
            }
        };

        void fetchVideos();
    }, [navigate]);

    // 配信サービス一覧取得
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/services",
                    { credentials: "include" }
                );

                if (!response.ok) {
                    console.error("サービス一覧の取得に失敗しました");
                    return;
                }

                const data = await response.json();
                setServices(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("サービス一覧取得エラー:", error);
            }
        };

        void fetchServices();
    }, []);

    return (
        <div className="video-list">
            <header>
                <h1>動画一括管理</h1>

                <button
                    className="add-video-button"
                    onClick={() => navigate("/videos/new")}
                >
                    ＋ 動画を登録
                </button>
            </header>

            <main>
                {/* 絞り込み */}
                <div className="filters">
                    <select
                        value={selectedService}
                        onChange={e => setSelectedService(e.target.value)}
                    >
                        <option value="">すべてのサービス</option>
                        {services.map(service => (
                            <option
                                key={service.serviceId}
                                value={service.serviceName}
                            >
                                {service.serviceName}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedGenre}
                        onChange={e => setSelectedGenre(e.target.value)}
                    >
                        <option value="">すべてのジャンル</option>
                        <option value="アニメ">アニメ</option>
                        <option value="映画">映画</option>
                        <option value="国内ドラマ">国内ドラマ</option>
                        <option value="海外ドラマ">海外ドラマ</option>
                        <option value="韓国ドラマ">韓国ドラマ</option>
                        <option value="バラエティ">バラエティ</option>
                        <option value="ドキュメンタリー">ドキュメンタリー</option>
                        <option value="音楽">音楽</option>
                        <option value="スポーツ">スポーツ</option>
                        <option value="アニメ映画">アニメ映画</option>
                        <option value="その他">その他</option>
                    </select>

                    <select
                        value={selectedStatus}
                        onChange={e => setSelectedStatus(e.target.value)}
                    >
                        <option value="">すべての視聴状況</option>
                        <option value="未視聴">未視聴</option>
                        <option value="視聴中">視聴中</option>
                        <option value="視聴済み">視聴済み</option>
                    </select>

                    <span className="video-count">
                        {selectedService || selectedGenre || selectedStatus
                            ? `該当${filteredVideos.length}件`
                            : `全${filteredVideos.length}件`}
                    </span>
                </div>

                {/* 動画一覧テーブル */}
                <div className="table-container">
                    <table>
                        <thead>
                        <tr>
                            <th>動画タイトル</th>
                            <th>サービス名</th>
                            <th>ジャンル</th>
                            <th>視聴状況</th>
                            <th>視聴期限</th>
                            <th>詳細</th>
                        </tr>
                        </thead>

                        <tbody>
                        {paginatedVideos.map(video => {
                            const serviceColors = {
                                "Netflix": "netflix",
                                "Amazon Prime Video": "amazon",
                                "Disney+": "disney",
                                "ABEMAプレミアム": "abema",
                                "TVer": "tver"
                            };

                            return (
                                <tr key={video.videoId}>
                                    <td>{video.title}</td>

                                    <td>
                                        <div className="service-labels">
                                            {(video.services || []).map(service => (
                                                <span
                                                    key={service.serviceId}
                                                    className={`service-badge ${serviceColors[service.serviceName] || ""}`}
                                                >
                                                        {service.serviceName}
                                                    </span>
                                            ))}
                                        </div>
                                    </td>

                                    <td>{video.genre}</td>

                                    <td>
                                        {video.viewingStatus && (
                                            <span
                                                className={`status-badge ${
                                                    video.viewingStatus === "未視聴"
                                                        ? "status-unwatched"
                                                        : video.viewingStatus === "視聴中"
                                                            ? "status-watching"
                                                            : "status-watched"
                                                }`}
                                            >
                                                    {video.viewingStatus}
                                                </span>
                                        )}
                                    </td>

                                    <td>{video.viewingDeadline || "－"}</td>

                                    <td>
                                        <button
                                            className="detail-button"
                                            onClick={() =>
                                                navigate(`/videos/${video.videoId}`)
                                            }
                                        >
                                            詳細
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>

                {/* ページネーション */}
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage(page => page - 1)}
                        disabled={currentPage === 1}
                    >
                        前へ
                    </button>

                    <span>{currentPage} / {totalPages}</span>

                    <button
                        onClick={() => setCurrentPage(page => page + 1)}
                        disabled={currentPage === totalPages}
                    >
                        次へ
                    </button>
                </div>
            </main>

            {/* ログアウト */}
            <footer>
                <button
                    className="logout-button"
                    onClick={async () => {
                        try {
                            const response = await fetch(
                                "http://localhost:8080/api/logout",
                                {
                                    method: "POST",
                                    credentials: "include"
                                }
                            );

                            if (!response.ok) {
                                alert("ログアウトに失敗しました");
                                return;
                            }

                            navigate("/login");
                        } catch (error) {
                            console.error("ログアウトエラー:", error);
                            alert("通信エラーが発生しました");
                        }
                    }}
                >
                    ログアウト
                </button>
            </footer>
        </div>
    );
}

// =========================
// 動画登録画面
// =========================

function VideoRegister() {
    const navigate = useNavigate();

    const [services, setServices] = useState([]);
    const [title, setTitle] = useState("");
    const [selectedServiceIds, setSelectedServiceIds] = useState([]);
    const [genre, setGenre] = useState("");
    const [viewingStatus, setViewingStatus] = useState("");
    const [viewingDeadline, setViewingDeadline] = useState("");
    const [memo, setMemo] = useState("");

    // 配信サービス一覧取得
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/services",
                    { credentials: "include" }
                );

                if (!response.ok) {
                    console.error("サービス一覧の取得に失敗しました");
                    return;
                }

                const data = await response.json();
                setServices(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("サービス取得エラー:", error);
            }
        };

        void fetchServices();
    }, []);

    // 配信サービス選択
    const handleServiceChange = (serviceId) => {
        setSelectedServiceIds(prev =>
            prev.includes(String(serviceId))
                ? prev.filter(id => id !== String(serviceId))
                : [...prev, String(serviceId)]
        );
    };

    // 動画登録
    const handleRegister = async () => {
        if (!title.trim()) {
            alert("タイトルを入力してください");
            return;
        }

        if (selectedServiceIds.length === 0) {
            alert("配信サービスを選択してください");
            return;
        }

        const videoData = {
            title: title.trim(),
            genre,
            viewingStatus: viewingStatus || null,
            viewingDeadline: viewingDeadline || null,
            memo,
        };

        const params = new URLSearchParams();

        selectedServiceIds.forEach(id => {
            params.append("serviceIds", id);
        });

        try {
            const response = await fetch(
                `http://localhost:8080/api/videos?${params.toString()}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(videoData),
                }
            );

            if (!response.ok) {
                alert("動画の登録に失敗しました");
                return;
            }

            alert("動画を登録しました");
            navigate("/videos");
        } catch (error) {
            console.error("動画登録エラー:", error);
            alert("通信エラーが発生しました");
        }
    };

    return (
        <div className="video-register">
            <h2>動画登録</h2>

            <div className="form-group">
                <label>タイトル</label>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    maxLength={30}
                    placeholder="動画タイトルを入力"
                />
            </div>

            <div className="form-group">
                <label>配信サービス</label>
                <div className="service-options">
                    {services.map(service => (
                        <label
                            className="service-option"
                            key={service.serviceId}
                        >
                            <input
                                type="checkbox"
                                checked={selectedServiceIds.includes(
                                    String(service.serviceId)
                                )}
                                onChange={() =>
                                    handleServiceChange(service.serviceId)
                                }
                            />
                            {service.serviceName}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label>ジャンル</label>
                <select
                    value={genre}
                    onChange={e => setGenre(e.target.value)}
                >
                    <option value="">選択してください</option>
                    <option value="映画">映画</option>
                    <option value="ドラマ">ドラマ</option>
                    <option value="アニメ">アニメ</option>
                    <option value="バラエティ">バラエティ</option>
                    <option value="ドキュメンタリー">ドキュメンタリー</option>
                    <option value="その他">その他</option>
                </select>
            </div>

            <div className="form-group">
                <label>視聴状況</label>
                <select
                    value={viewingStatus}
                    onChange={e => setViewingStatus(e.target.value)}
                >
                    <option value="">未選択</option>
                    <option value="未視聴">未視聴</option>
                    <option value="視聴中">視聴中</option>
                    <option value="視聴済み">視聴済み</option>
                </select>
            </div>

            <div className="form-group">
                <label>視聴期限</label>
                <input
                    type="date"
                    value={viewingDeadline}
                    onChange={e => setViewingDeadline(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>メモ</label>
                <textarea
                    value={memo}
                    onChange={e => setMemo(e.target.value)}
                    maxLength={50}
                    placeholder="メモを入力"
                />
            </div>

            <div className="form-buttons">
                <button onClick={handleRegister}>登録</button>
                <button onClick={() => navigate("/videos")}>戻る</button>
            </div>
        </div>
    );
}

// =========================
// 動画詳細画面
// =========================

function VideoDetail() {
    const navigate = useNavigate();
    const { videoId } = useParams();
    const [video, setVideo] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const response = await fetch(
                    `http://localhost:8080/api/videos/${videoId}`,
                    { credentials: "include" }
                );

                if (response.status === 401) {
                    navigate("/login");
                    return;
                }

                if (!response.ok) {
                    alert("動画情報の取得に失敗しました");
                    return;
                }

                const data = await response.json();
                setVideo(data);
            } catch (error) {
                console.error("動画取得エラー:", error);
                alert("通信エラーが発生しました");
            } finally {
                setIsLoading(false);
            }
        };

        void fetchVideo();
    }, [videoId, navigate]);

    if (isLoading) {
        return <p>読み込み中...</p>;
    }

    if (!video) {
        return <p>動画情報を表示できません。</p>;
    }

    return (
        <div className="video-detail">
            <h2>動画詳細</h2>

            <table>
                <tbody>
                <tr>
                    <th>タイトル</th>
                    <td>{video.title}</td>
                </tr>
                <tr>
                    <th>配信サービス</th>
                    <td>
                        {(video.services || [])
                            .map(service => service.serviceName)
                            .join("、") || "未設定"}
                    </td>
                </tr>
                <tr>
                    <th>ジャンル</th>
                    <td>{video.genre || "未設定"}</td>
                </tr>
                <tr>
                    <th>視聴状況</th>
                    <td>{video.viewingStatus || "未設定"}</td>
                </tr>
                <tr>
                    <th>視聴期限</th>
                    <td>{video.viewingDeadline || "未設定"}</td>
                </tr>
                <tr>
                    <th>メモ</th>
                    <td>{video.memo || "なし"}</td>
                </tr>
                </tbody>
            </table>

            <div className="form-buttons detail-actions">
                <button
                    className="detail-edit-button"
                    onClick={() => navigate(`/videos/${videoId}/edit`)}
                >
                    編集
                </button>
                <button
                    className="detail-back-button"
                    onClick={() => navigate("/videos")}
                >
                    一覧に戻る
                </button>
            </div>
        </div>
    );
}

// =========================
// 動画編集画面
// =========================

function VideoEdit() {
    const navigate = useNavigate();
    const { videoId } = useParams();

    const [services, setServices] = useState([]);
    const [title, setTitle] = useState("");
    const [selectedServiceIds, setSelectedServiceIds] = useState([]);
    const [genre, setGenre] = useState("");
    const [viewingStatus, setViewingStatus] = useState("");
    const [viewingDeadline, setViewingDeadline] = useState("");
    const [memo, setMemo] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    // 動画情報・配信サービス一覧取得
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [serviceResponse, videoResponse] = await Promise.all([
                    fetch("http://localhost:8080/api/services", {
                        credentials: "include",
                    }),
                    fetch(`http://localhost:8080/api/videos/${videoId}`, {
                        credentials: "include",
                    }),
                ]);

                if (videoResponse.status === 401) {
                    navigate("/login");
                    return;
                }

                if (!serviceResponse.ok || !videoResponse.ok) {
                    alert("データの取得に失敗しました");
                    return;
                }

                const serviceData = await serviceResponse.json();
                const videoData = await videoResponse.json();

                setServices(Array.isArray(serviceData) ? serviceData : []);
                setTitle(videoData.title || "");
                setSelectedServiceIds(
                    (videoData.services || []).map(service =>
                        String(service.serviceId)
                    )
                );
                setGenre(videoData.genre || "");
                setViewingStatus(videoData.viewingStatus || "");
                setViewingDeadline(videoData.viewingDeadline || "");
                setMemo(videoData.memo || "");
            } catch (error) {
                console.error("データ取得エラー:", error);
                alert("通信エラーが発生しました");
            } finally {
                setIsLoading(false);
            }
        };

        void fetchData();
    }, [videoId, navigate]);

    // 配信サービス選択
    const handleServiceChange = (serviceId) => {
        setSelectedServiceIds(prev =>
            prev.includes(String(serviceId))
                ? prev.filter(id => id !== String(serviceId))
                : [...prev, String(serviceId)]
        );
    };

    // 動画更新
    const handleUpdate = async () => {
        if (!title.trim()) {
            alert("タイトルを入力してください");
            return;
        }

        if (selectedServiceIds.length === 0) {
            alert("配信サービスを選択してください");
            return;
        }

        const videoData = {
            title: title.trim(),
            genre,
            viewingStatus: viewingStatus || null,
            viewingDeadline: viewingDeadline || null,
            memo,
        };

        const params = new URLSearchParams();

        selectedServiceIds.forEach(id => {
            params.append("serviceIds", id);
        });

        try {
            const response = await fetch(
                `http://localhost:8080/api/videos/${videoId}?${params.toString()}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(videoData),
                }
            );

            if (!response.ok) {
                alert("動画の更新に失敗しました");
                return;
            }

            alert("動画を更新しました");
            navigate(`/videos/${videoId}`);
        } catch (error) {
            console.error("動画更新エラー:", error);
            alert("通信エラーが発生しました");
        }
    };

    // 動画削除
    const handleDelete = async () => {
        if (!window.confirm("この動画を削除しますか？")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/api/videos/${videoId}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                alert("動画の削除に失敗しました");
                return;
            }

            alert("動画を削除しました");
            navigate("/videos");
        } catch (error) {
            console.error("動画削除エラー:", error);
            alert("通信エラーが発生しました");
        }
    };

    if (isLoading) {
        return <p>読み込み中...</p>;
    }

    return (
        <div className="video-edit">
            <h2>動画編集</h2>

            <div className="form-group">
                <label>タイトル</label>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    maxLength={30}
                />
            </div>

            <div className="form-group">
                <label>配信サービス</label>
                <div className="service-options">
                    {services.map(service => (
                        <label
                            className="service-option"
                            key={service.serviceId}
                        >
                            <input
                                type="checkbox"
                                checked={selectedServiceIds.includes(
                                    String(service.serviceId)
                                )}
                                onChange={() =>
                                    handleServiceChange(service.serviceId)
                                }
                            />
                            {service.serviceName}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label>ジャンル</label>
                <select
                    value={genre}
                    onChange={e => setGenre(e.target.value)}
                >
                    <option value="">選択してください</option>
                    <option value="映画">映画</option>
                    <option value="ドラマ">ドラマ</option>
                    <option value="アニメ">アニメ</option>
                    <option value="バラエティ">バラエティ</option>
                    <option value="ドキュメンタリー">ドキュメンタリー</option>
                    <option value="その他">その他</option>
                </select>
            </div>

            <div className="form-group">
                <label>視聴状況</label>
                <select
                    value={viewingStatus}
                    onChange={e => setViewingStatus(e.target.value)}
                >
                    <option value="">未選択</option>
                    <option value="未視聴">未視聴</option>
                    <option value="視聴中">視聴中</option>
                    <option value="視聴済み">視聴済み</option>
                </select>
            </div>

            <div className="form-group">
                <label>視聴期限</label>
                <input
                    type="date"
                    value={viewingDeadline}
                    onChange={e => setViewingDeadline(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>メモ</label>
                <textarea
                    value={memo}
                    onChange={e => setMemo(e.target.value)}
                    maxLength={50}
                />
            </div>

            <div className="form-buttons">
                <button onClick={handleUpdate}>更新</button>
                <button onClick={() => navigate(`/videos/${videoId}`)}>
                    キャンセル
                </button>
                <button onClick={handleDelete}>削除</button>
            </div>
        </div>
    );
}

// =========================
// アプリのルーティング
// =========================

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<UserRegister />} />
                <Route path="/videos" element={<VideoList />} />
                <Route path="/videos/new" element={<VideoRegister />} />
                <Route path="/videos/:videoId" element={<VideoDetail />} />
                <Route path="/videos/:videoId/edit" element={<VideoEdit />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
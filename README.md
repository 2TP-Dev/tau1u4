# Web Game Ôn Thi Tiếng Anh CB1 (Units 1–4)

Ứng dụng web tĩnh ôn thi tiếng Anh theo cấu trúc **5 phần (thang điểm 10)** của đề ôn tập *test 1_ Ôn Tập.docx*, bám sát nội dung **Units 1–4 (Life Pre-Intermediate)**, kèm **13 file audio gốc** trích xuất từ bài giảng và **giải thích + dịch tiếng Việt** cho mọi câu trả lời.

## Cấu trúc thư mục

```text
on-thi-tieng-anh-cb1/
├── index.html          # Trang chính của ứng dụng
├── styles.css          # Giao diện & responsive CSS
├── data.js             # Dữ liệu 3 đề thi thử, 13 bài nghe, tổng kết kiến thức
├── app.js              # Logic chấm điểm, đồng hồ, âm thanh, lưu tiến độ
├── README.md           # Hướng dẫn sử dụng & đưa lên GitHub Pages
└── audio/              # 13 file MP3 gốc từ Unit 1–4 (~19.9 MB)
    ├── u1_track01.mp3
    ├── u1_track05.mp3
    ├── u1_track08.mp3
    ├── u2_track09.mp3
    ├── u2_track11.mp3
    ├── u2_track15.mp3
    ├── u3_track17.mp3
    ├── u3_track19.mp3
    ├── u3_track21.mp3
    ├── u3_track24.mp3
    ├── u4_track26.mp3
    ├── u4_track30.mp3
    └── u4_track33.mp3
```

## Tính năng chính

- **3 Đề Thi Thử Hoàn Chỉnh (Thang điểm 10 — 2 điểm/phần)**:
  - **I. Conversation (2đ)**: Sắp xếp hội thoại 1–7 và điền từ vào chỗ trống từ ngân hàng từ.
  - **II. Grammar & Vocabulary (2đ)**: 10 câu trắc nghiệm ngữ pháp, từ vựng, phát âm.
  - **III. Reading (2đ)**: 2 bài đọc hiểu × 5 câu trắc nghiệm.
  - **IV. Writing (2đ)**: Sắp xếp từ thành câu (5 câu) và viết câu từ gợi ý (5 câu).
  - **V. Listening (2đ)**: Nghe điền từ + nghe trắc nghiệm trực tiếp với file MP3 gốc.
- **Phòng Luyện Nghe (13 Track MP3)**: Chọn tốc độ phát `0.8x / 1x / 1.2x`, tóm tắt tiếng Việt, từ vựng trọng tâm và câu hỏi trắc nghiệm tự chấm.
- **Tổng Kết Kiến Thức Chi Tiết**: Ngữ pháp, từ vựng, giao tiếp và phát âm của Units 1–4 kèm bẫy hay gặp khi thi.
- **Chú thích đầy đủ**: Mọi đáp án đều có lý do chọn và bản dịch tiếng Việt.
- **Lưu tiến độ cục bộ**: Điểm XP, chuỗi đúng và kỷ lục cá nhân lưu trên trình duyệt (`localStorage`).

## Cách chạy trên máy tính

1. Giải nén file `.zip`.
2. Mở trực tiếp `index.html` bằng Chrome, Edge hoặc Firefox (để nghe đầy đủ file `audio/*.mp3`, nên giữ nguyên cấu trúc thư mục).
3. Nếu trình duyệt hạn chế phát file nội bộ, có thể mở nhanh bằng **Live Server** trên VS Code hoặc chạy lệnh trong thư mục dự án:

```bash
python3 -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Cách đưa lên GitHub & bật GitHub Pages

1. Đăng nhập GitHub và tạo một repository mới (ví dụ: `on-thi-tieng-anh-cb1`, chọn **Public**).
2. Vào repository vừa tạo, chọn **Add file → Upload files**.
3. Kéo thả toàn bộ **nội dung bên trong thư mục** (`index.html`, `styles.css`, `data.js`, `app.js`, `README.md` và thư mục `audio/`) vào trang upload.
   - Mẹo: mọi file `.mp3` trong `audio/` đều dưới 3 MB nên upload trực tiếp trên web GitHub không bị giới hạn dung lượng.
4. Nhấn **Commit changes**.
5. Vào **Settings → Pages**.
6. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
7. Đợi khoảng 1–2 phút và mở đường dẫn GitHub Pages được cấp (dạng `https://<ten-tai-khoan>.github.io/on-thi-tieng-anh-cb1/`).

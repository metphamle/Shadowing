# Phòng nói Shadowing (bản 2)

Website tĩnh luyện nói tiếng Đức và tiếng Anh Mỹ bằng giọng người thật (video YouTube nhúng), trình độ B1 đến C2.

## Chức năng
- Phát từng câu của video YouTube theo mốc giây, lặp câu, đổi tốc độ.
- Ghi âm giọng bạn và nghe lại, nút "Gốc rồi tôi" để so trực tiếp.
- Chấm từng từ bằng nhận dạng giọng nói của trình duyệt (Chrome/Edge), kèm gợi ý phát âm cho người Việt.
- Bấm vào từ hoặc cụm: giải nghĩa tiếng Việt và cách dùng (từ `glossary` trong dữ liệu); từ chưa có thì tra Wiktionary, kèm link Google Dịch, DWDS, Duden, Cambridge, YouGlish.
- Chỉnh mốc thời gian câu ngay trên web (lưu trong trình duyệt), tải file mốc đã chỉnh.
- Tự thêm video YouTube kèm lời thoại.

## Dữ liệu
`data/clips.json`: mảng clip theo schema của thread soạn nội dung
(`id, lang, level, source{videoId,url,title,speaker,channel,license}, segments[{start,end,text,vi,verified}], glossary{khóa viết thường: {lemma,pos,ipa,meaning_vi,usage_vi,example,example_vi}}, notes`).

## Chạy thử trên máy
Cần chạy qua http (không mở file trực tiếp): `python3 -m http.server 8000` trong thư mục này rồi mở http://localhost:8000.

## Đưa lên GitHub Pages
Đẩy thư mục này lên một repo, bật Settings → Pages → Deploy from branch (main, thư mục gốc).

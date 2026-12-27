// ===== SỬA THÔNG TIN THIỆP Ở ĐÂY =====
// Mục nào để trống ("" hoặc []) thì thiệp tự ẩn mục đó.
window.THIEP = {
  chuRe: "Công Đạt",
  coDau: "Thu Hằng",
  chuCaiDau: ["Đ", "H"],

  ngay: "2027-01-16",                 // năm-tháng-ngày, thứ và tờ lịch tự tính
  gio: "10:00",
  buoi: "sáng",
  amLich: "Ngày 9 tháng Chạp năm Bính Ngọ",

  noi: "Tại nhà gái",
  diaChi: "Số nhà 35, ngõ 3,\nkhu phố Hoàng Quốc Việt,\nTừ Sơn, Bắc Ninh",   // \n là xuống dòng
  banDo: "https://maps.app.goo.gl/Xyje9ubU71i1yaKU7?g_st=ifm",   // link Google Maps

  nhaTrai: [],                        // ví dụ: ["Ông Nguyễn Văn A", "Bà Trần Thị B"]
  nhaGai: [],

  // Ảnh cưới, theo thứ tự trong album. Mỗi dòng: [file, phần ảnh được giữ khi cắt vừa khung "ngang dọc", độ phóng].
  // Muốn đổi ảnh: chép đè file cùng tên trong images/. Mặt bị cắt thì chỉnh số %: dọc 0% là giữ phía trên, 100% là phía dưới.
  anh: [
    ["images/anh-01.jpg", "50% 85%"],           // tràn viền, xé mép
    ["images/anh-02.jpg", "80% 50%"],           // khung vòm
    ["images/anh-03.jpg", "50% 50%"],           // khung vòm
    ["images/anh-04.jpg", "50% 40%"],           // polaroid
    ["images/anh-05.jpg", "50% 60%"],           // polaroid
    ["images/anh-06.jpg", "50% 45%"],           // vòm lớn
    ["images/anh-07.jpg", "50% 50%"],           // tràn viền, ảnh ngang
    ["images/anh-08.jpg", "50% 50%"],           // khung lớn trái
    ["images/anh-09.jpg", "52% 70%", 1.35],     // khung nhỏ phải
    ["images/anh-10.jpg", "30% 59%", 1.15],     // bưu thiếp, cắt ngang
    ["images/anh-11.jpg", "50% 40%"],           // ô cửa sổ
    ["images/anh-12.jpg", "55% 65%", 1.15],     // ô cửa sổ
    ["images/anh-13.jpg", "50% 35%"],            // ô cửa sổ
    ["images/anh-14.jpg", "50% 15%"],           // ô cửa sổ
    ["images/anh-15.jpg", "57% 64%", 1.45],      // vòng hoa
    ["images/anh-16.jpg", "55% 82%", 1.35],     // hành lang, ảnh nhỏ
    ["images/anh-17.jpg", "50% 100%"],          // hành lang, ảnh nhỏ
    ["images/anh-18.jpg", "15.6% 73%", 1.92],   // dải ba khung đều
    ["images/anh-19.jpg", "13.5% 72%", 1.92],   // dải ba khung đều
    ["images/anh-20.jpg", "0% 78%", 1.92],      // dải ba khung đều
    ["images/anh-21.jpg", "50% 50%"],           // cặp ảnh cầu thang
    ["images/anh-22.jpg", "50% 50%"],           // cặp ảnh cầu thang
    ["images/anh-23.jpg", "30% 50%"],           // tràn viền, ảnh ngang
    ["images/anh-24.jpg", "50% 50%"],           // khung lớn phải
    ["images/anh-25.jpg", "60% 35%"],           // khung nhỏ trái
    ["images/anh-26.jpg", "50% 50%"],           // cuộn phim, ảnh lớn
    ["images/anh-27.jpg", "50% 50%"],           // cuộn phim, ảnh nhỏ
    ["images/anh-28.jpg", "50% 50%"],           // cuộn phim, ảnh nhỏ
    ["images/anh-29.jpg", "50% 50%"],           // cuộn phim, ảnh nhỏ
    ["images/anh-30.jpg", "50% 50%"],           // cuộn phim, ảnh nhỏ
    ["images/anh-31.jpg", "50% 35%"],           // con tem
    ["images/anh-32.jpg", "50% 50%"],           // ảnh kết
  ],

  // Nhạc: để trống thì phát hộp nhạc Canon có sẵn; hoặc ghi "images/nhac.mp3"
  nhac: "",
};

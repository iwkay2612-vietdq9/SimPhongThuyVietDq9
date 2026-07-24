╔══════════════════════════════════════════════════════════════╗
║           SIM PHONG THỦY - EXCEL ADD-IN                      ║
║           Phân tích phong thủy số điện thoại                  ║
╚══════════════════════════════════════════════════════════════╝

═══════════════════════════════════════
  CÁCH CÀI ĐẶT TỰ ĐỘNG
═══════════════════════════════════════

  1. Đóng tất cả cửa sổ Excel (quan trọng!)
  2. Click đúp vào file "CaiDat.bat"
  3. Chờ cài đặt hoàn tất
  4. Mở Excel → Tab "Phong Thủy" sẽ xuất hiện

═══════════════════════════════════════
  CÁCH CÀI ĐẶT THỦ CÔNG
═══════════════════════════════════════

  Nếu cài tự động không được, làm theo các bước sau:

  1. Copy file "SimPhongThuy.xlam" vào thư mục:
     %AppData%\Microsoft\AddIns\
     (Ví dụ: C:\Users\<tên>\AppData\Roaming\Microsoft\AddIns\)

  2. Mở Excel
  3. Vào: File → Options → Add-ins
  4. Ở dòng "Manage", chọn "Excel Add-ins" → nhấn "Go..."
  5. Nhấn "Browse..." → tìm đến file SimPhongThuy.xlam
  6. Tick chọn "SimPhongThuy" → OK

═══════════════════════════════════════
  CÁCH SỬ DỤNG
═══════════════════════════════════════

  CÁCH 1: Dùng nút trên Ribbon
  ─────────────────────────────
  1. Mở file Excel có cột số điện thoại
  2. Nhấn tab "Phong Thủy" trên thanh Ribbon
  3. Nhấn nút "Phân tích Phong Thủy"
  4. Chọn cột chứa số điện thoại
  5. Kết quả sẽ được tạo trong sheet mới "PhongThuy_KetQua"

  CÁCH 2: Dùng hàm (công thức)
  ─────────────────────────────
  Gõ trực tiếp trong ô Excel:

    =SPT_ChuanHoa(A1)    → Chuẩn hóa số điện thoại
    =SPT_MenhSim(A1)     → Mệnh: Kim / Mộc / Thủy / Hỏa / Thổ
    =SPT_TenQue(A1)      → Tên quẻ Kinh Dịch
    =SPT_CatHung(A1)     → Đại Cát / Cát / Bình Hòa / Hung
    =SPT_NangLuong(A1)   → OK / Yếu

═══════════════════════════════════════
  XỬ LÝ LỖI THƯỜNG GẶP
═══════════════════════════════════════

  ❌ Lỗi "Macro bị chặn":
     → Vào File > Options > Trust Center > Trust Center Settings
     → Macro Settings > chọn "Enable all macros"
     → Tick "Trust access to the VBA project object model"

  ❌ Lỗi "File đang được sử dụng":
     → Đóng tất cả cửa sổ Excel rồi thử lại

  ❌ Không thấy tab "Phong Thủy":
     → Kiểm tra add-in đã được kích hoạt:
        File > Options > Add-ins > Manage: Excel Add-ins > Go
        Tick chọn "SimPhongThuy"

═══════════════════════════════════════
  YÊU CẦU HỆ THỐNG
═══════════════════════════════════════

  • Windows 7/8/10/11
  • Microsoft Excel 2010 trở lên (hỗ trợ .xlam)
  • Cho phép chạy macro trong Excel

═══════════════════════════════════════
  THÔNG TIN PHIÊN BẢN
═══════════════════════════════════════

  Phiên bản: 1.0
  Ngày:      24/07/2026


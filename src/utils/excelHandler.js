import * as XLSX from 'xlsx';
import ExcelJS from 'exceljs';
import { phanTichSim } from './phongThuy';

// Dữ liệu số mẫu mặc định
export const SAMPLE_PHONES = [
  "0975249677",
  "0976558741",
  "0982534527",
  "0325266931",
  "0349586449",
  "0378154543",
  "0349927587",
  "0377525594",
  "0338882749",
  "0912345678",
  "0909999888",
  "0988776655",
  "0399112233",
  "0866554433",
  "0966888999"
];

/**
 * Tải file mẫu Excel (.xlsx)
 */
export async function downloadSampleExcel() {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('SimPhongThuy_Mau');

  // Set column width
  worksheet.columns = [
    { header: 'Số Điện Thoại', key: 'sdt', width: 22 }
  ];

  // Format header
  const headerRow = worksheet.getRow(1);
  headerRow.height = 30;
  headerRow.getCell(1).font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.getCell(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF008000' } // Green
  };
  headerRow.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };

  // Add sample rows
  SAMPLE_PHONES.forEach(phone => {
    const row = worksheet.addRow({ sdt: phone });
    const cell = row.getCell(1);
    cell.numFmt = '@'; // Text format
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
  });

  // Generate buffer & trigger download
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'SimPhongThuy_FileMau.xlsx';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

/**
 * Đọc file Excel từ máy người dùng
 */
export function parseUploadedFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Lấy sheet đầu tiên
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Chuyển sang mảng các dòng
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, raw: false });

        if (!jsonData || jsonData.length === 0) {
          reject(new Error("File Excel rỗng hoặc không có dữ liệu!"));
          return;
        }

        // Tìm tất cả các chuỗi trông giống số điện thoại
        const extractedPhones = [];

        for (let r = 0; r < jsonData.length; r++) {
          const row = jsonData[r];
          if (!row) continue;

          for (let c = 0; c < row.length; c++) {
            const cellVal = row[c];
            if (!cellVal) continue;

            const strVal = String(cellVal).trim();
            const cleaned = strVal.replace(/\D/g, "");

            // Nếu số có độ dài từ 9 đến 11 ký tự thì coi là SĐT
            if (cleaned.length >= 9 && cleaned.length <= 11) {
              extractedPhones.push(strVal);
            }
          }
        }

        if (extractedPhones.length === 0) {
          reject(new Error("Không tìm thấy cột chứa số điện thoại hợp lệ trong file Excel!"));
          return;
        }

        // Loại bỏ trùng lặp nếu cần (hoặc giữ nguyên theo thứ tự)
        resolve(extractedPhones);
      } catch (err) {
        reject(new Error("Không thể đọc file Excel: " + err.message));
      }
    };

    reader.onerror = () => reject(new Error("Lỗi khi đọc file!"));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Xuất file kết quả dạng Excel (.xlsx) chuẩn màu sắc như hình mẫu của người dùng
 */
export async function exportResultExcel(results, filename = "PhongThuy_KetQua.xlsx") {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('PhongThuy_KetQua');

  // Thiết lập độ rộng cột y hệt file Excel VBA
  worksheet.columns = [
    { key: 'sdt', width: 22 },
    { key: 'menh', width: 14 },
    { key: 'que', width: 30 },
    { key: 'cathung', width: 18 },
    { key: 'nangluong', width: 14 }
  ];

  // Dòng Tiêu đề (Header)
  const headers = [
    "DL SAU KHI TÁC\nĐÚNG ĐỊNH DẠNG",
    "MỆNH\nSIM",
    "TÊN QUẺ",
    "CÁT -\nHUNG QUẺ",
    "NĂNG\nLƯỢNG"
  ];

  const headerRow = worksheet.addRow(headers);
  headerRow.height = 42;

  headerRow.eachCell((cell) => {
    cell.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFF00' } }; // Chữ vàng #FFFF00
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF006400' } // Nền xanh đậm #006400
    };
    cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FF005000' } },
      left: { style: 'thin', color: { argb: 'FF005000' } },
      bottom: { style: 'thin', color: { argb: 'FF005000' } },
      right: { style: 'thin', color: { argb: 'FF005000' } }
    };
  });

  // Ghi từng dòng kết quả
  results.forEach((item) => {
    if (!item.isValid) return;

    const row = worksheet.addRow([
      item.displayFormatted,
      item.menhText,
      item.queText,
      item.chText,
      item.nlText
    ]);

    row.height = 24;

    // Cell 1: SĐT (Nền kem nhạt #FFFFDC)
    const c1 = row.getCell(1);
    c1.numFmt = '@';
    c1.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF000000' } };
    c1.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFDC' } };
    c1.alignment = { horizontal: 'center', vertical: 'middle' };

    // Cell 2: Mệnh Sim (Màu tương ứng ngũ hành)
    const c2 = row.getCell(2);
    c2.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF' + item.menhInfo.fgHex } };
    c2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF' + item.menhInfo.bgHex } };
    c2.alignment = { horizontal: 'center', vertical: 'middle' };

    // Cell 3: Tên Quẻ (Nền kem nhạt #FFFFDC)
    const c3 = row.getCell(3);
    c3.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF000000' } };
    c3.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFDC' } };
    c3.alignment = { horizontal: 'center', vertical: 'middle' };

    // Cell 4: Cát - Hung Quẻ (Màu Cát Hung)
    const c4 = row.getCell(4);
    c4.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF' + item.chInfo.fgHex } };
    c4.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF' + item.chInfo.bgHex } };
    c4.alignment = { horizontal: 'center', vertical: 'middle' };

    // Cell 5: Năng Lượng (Màu Năng Lượng)
    const c5 = row.getCell(5);
    c5.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FF' + item.nlInfo.fgHex } };
    c5.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF' + item.nlInfo.bgHex } };
    c5.alignment = { horizontal: 'center', vertical: 'middle' };

    // Đóng viền tất cả cell trong dòng
    row.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin', color: { argb: 'FF008000' } },
        left: { style: 'thin', color: { argb: 'FF008000' } },
        bottom: { style: 'thin', color: { argb: 'FF008000' } },
        right: { style: 'thin', color: { argb: 'FF008000' } }
      };
    });
  });

  // Tải file về máy
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

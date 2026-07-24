/**
 * Module tính toán Phong Thủy Sim theo chuẩn Kinh Dịch & Ngũ Hành
 * Chuyển thể 100% chính xác từ SimPhongThuy.bas
 */

// 1. Chuẩn hóa số điện thoại
export function chuanHoaSo(raw) {
  if (!raw) return "";
  let s = String(raw).replace(/\D/g, "");
  if (s.startsWith("84") && s.length === 11) {
    s = "0" + s.substring(2);
  }
  if (s.length === 9) {
    s = "0" + s;
  }
  if (s.length !== 10 || !s.startsWith("0")) {
    return "";
  }
  return s;
}

// 2. Tính Mệnh Sim (1=Thủy, 2=Thổ, 3=Mộc, 4=Kim, 5=Hỏa)
export function tinhMenh(sdt) {
  let tong = 0;
  for (let i = 0; i < sdt.length; i++) {
    tong += parseInt(sdt[i], 10);
  }
  while (tong >= 10) {
    let t2 = 0;
    const str = String(tong);
    for (let i = 0; i < str.length; i++) {
      t2 += parseInt(str[i], 10);
    }
    tong = t2;
  }

  switch (tong) {
    case 0:
    case 1:
      return 1; // Thủy
    case 2:
    case 5:
    case 8:
      return 2; // Thổ
    case 3:
    case 4:
      return 3; // Mộc
    case 6:
    case 7:
      return 4; // Kim
    case 9:
      return 5; // Hỏa
    default:
      return 1;
  }
}

export function getMenhInfo(code) {
  switch (code) {
    case 1:
      return { text: "Thủy", bgHex: "0064C8", fgHex: "FFFFFF", cssBg: "#0064C8", cssFg: "#FFFFFF" };
    case 2:
      return { text: "Thổ", bgHex: "A06428", fgHex: "FFFFFF", cssBg: "#A06428", cssFg: "#FFFFFF" };
    case 3:
      return { text: "Mộc", bgHex: "228B22", fgHex: "FFFFFF", cssBg: "#228B22", cssFg: "#FFFFFF" };
    case 4:
      return { text: "Kim", bgHex: "FFD700", fgHex: "000000", cssBg: "#FFD700", cssFg: "#000000" };
    case 5:
      return { text: "Hỏa", bgHex: "DC1414", fgHex: "FFFFFF", cssBg: "#DC1414", cssFg: "#FFFFFF" };
    default:
      return { text: "", bgHex: "FFFFFF", fgHex: "000000", cssBg: "#FFFFFF", cssFg: "#000000" };
  }
}

// 3. Tính Quái (Thượng Quái, Hạ Quái)
export function tinhQuai(sdt) {
  let s1 = 0;
  let s2 = 0;
  for (let i = 0; i < 5; i++) {
    s1 += parseInt(sdt[i], 10);
  }
  for (let i = 5; i < 10; i++) {
    s2 += parseInt(sdt[i], 10);
  }
  let tq = s1 % 8;
  if (tq === 0) tq = 8;
  let hq = s2 % 8;
  if (hq === 0) hq = 8;
  return { tq, hq };
}

// 4. Tính Cát Hung Quẻ (1=Đại Cát, 2=Cát, 3=Bình Hòa, 4=Hung)
export function layCH(tq, hq) {
  const idx = (tq - 1) * 8 + hq;
  const daiCatList = [1, 15, 17, 27, 32, 35, 36, 43, 56, 57, 64];
  const hungList = [6, 8, 11, 13, 14, 26, 44, 47, 59, 63];
  const binhHoaList = [4, 5, 7, 18, 22, 23, 31, 33, 38, 42, 46, 50, 53, 54, 62];

  if (daiCatList.includes(idx)) return 1;
  if (hungList.includes(idx)) return 4;
  if (binhHoaList.includes(idx)) return 3;
  return 2; // Cát
}

export function getCatHungInfo(code) {
  switch (code) {
    case 1:
      return { text: "Đại Cát", bgHex: "008000", fgHex: "FFFFFF", cssBg: "#008000", cssFg: "#FFFFFF" };
    case 2:
      return { text: "Cát", bgHex: "90EE90", fgHex: "000000", cssBg: "#90EE90", cssFg: "#000000" };
    case 3:
      return { text: "Bình Hòa", bgHex: "FF8C00", fgHex: "FFFFFF", cssBg: "#FF8C00", cssFg: "#FFFFFF" };
    case 4:
      return { text: "Hung", bgHex: "DC1414", fgHex: "FFFFFF", cssBg: "#DC1414", cssFg: "#FFFFFF" };
    default:
      return { text: "", bgHex: "FFFFFF", fgHex: "000000", cssBg: "#FFFFFF", cssFg: "#000000" };
  }
}

// 5. Tên Tượng Quái & Quẻ
function tuongVN(idx) {
  const map = ["Thiên", "Trạch", "Hỏa", "Lôi", "Phong", "Thủy", "Sơn", "Địa"];
  return map[idx - 1] || "";
}

function quaiVN(idx) {
  const map = [
    "Thuần Càn", "Thuần Đoài", "Thuần Ly", "Thuần Chấn",
    "Thuần Tốn", "Thuần Khảm", "Thuần Cấn", "Thuần Khôn"
  ];
  return map[idx - 1] || "";
}

function tenRiengVN(tq, hq) {
  const idx = (tq - 1) * 8 + hq;
  const map = {
    2: "Lý",
    3: "Đồng Nhân",
    4: "Vô Vọng",
    5: "Cấu",
    6: "Tụng",
    7: "Độn",
    8: "Bĩ",
    9: "Quải",
    11: "Khuê",
    12: "Quy Muội",
    13: "Trung Phu",
    14: "Tiết",
    15: "Tổn",
    16: "Lâm",
    17: "Đại Hữu",
    18: "Cách",
    20: "Phệ Hạp",
    21: "Đỉnh",
    22: "Vị Tế",
    23: "Lữ",
    24: "Tấn",
    25: "Đại Tráng",
    26: "Quy Muội",
    27: "Phong",
    29: "Hằng",
    30: "Giải",
    31: "Tiểu Quá",
    32: "Dự",
    33: "Tiểu Súc",
    34: "Trung Phu",
    35: "Gia Nhân",
    36: "Ích",
    38: "Hoán",
    39: "Tiệm",
    40: "Quan",
    41: "Nhu",
    42: "Tiết",
    43: "Ký Tế",
    44: "Truân",
    45: "Tỉnh",
    47: "Kiển",
    48: "Sư",
    49: "Đại Súc",
    50: "Tổn",
    51: "Bí",
    52: "Di",
    53: "Cổ",
    54: "Mông",
    56: "Khiêm",
    57: "Thái",
    58: "Lâm",
    59: "Minh Di",
    60: "Phục",
    61: "Thăng",
    62: "Tỷ",
    63: "Bác"
  };
  return map[idx] || "";
}

export function layTenQueVN(tq, hq) {
  if (tq === hq) {
    return quaiVN(tq);
  }
  return `${tuongVN(tq)} ${tuongVN(hq)} ${tenRiengVN(tq, hq)}`.trim();
}

export function getNangLuongInfo(chCode) {
  if (chCode === 4) {
    return { text: "Yếu", bgHex: "DC1414", fgHex: "FFFFFF", cssBg: "#DC1414", cssFg: "#FFFFFF" };
  }
  return { text: "OK", bgHex: "008000", fgHex: "FFFFFF", cssBg: "#008000", cssFg: "#FFFFFF" };
}

// 6. Hàm tổng hợp phân tích 1 số điện thoại
export function phanTichSim(rawPhone) {
  const sc = chuanHoaSo(rawPhone);
  if (!sc) {
    return {
      raw: String(rawPhone || ""),
      sc: "",
      displayFormatted: String(rawPhone || ""),
      isValid: false,
      error: "Số không hợp lệ (Cần 10 chữ số bắt đầu bằng 0)"
    };
  }

  // Display format: bớt số 0 ở đầu (giống trong file Excel screenshot: 975249677)
  const displayFormatted = sc.substring(1);
  const menhCode = tinhMenh(sc);
  const menhInfo = getMenhInfo(menhCode);
  const { tq, hq } = tinhQuai(sc);
  const queText = layTenQueVN(tq, hq);
  const chCode = layCH(tq, hq);
  const chInfo = getCatHungInfo(chCode);
  const nlInfo = getNangLuongInfo(chCode);

  return {
    raw: String(rawPhone),
    sc,
    displayFormatted,
    isValid: true,
    menhCode,
    menhText: menhInfo.text,
    menhInfo,
    tq,
    hq,
    queText,
    chCode,
    chText: chInfo.text,
    chInfo,
    nlText: nlInfo.text,
    nlInfo
  };
}

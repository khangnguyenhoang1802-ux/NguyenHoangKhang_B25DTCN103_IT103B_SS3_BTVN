let tongPhanHoi = 0;
let soKhieuNaiNghiemTrong = 0;
let soKhieuNaiTrungBinh = 0;
let soKhieuNaiNhe = 0;
let soDeXuatCaiThien = 0;
let soPhanHoiTichCuc = 0;

while (true) {
    let coPhanHoi = prompt("Có khiếu nại / phản hồi mới từ bạn đọc không? (có / không)");

    if (coPhanHoi === null) {
        break;
    }

    coPhanHoi = coPhanHoi.toLowerCase();

    if (coPhanHoi === "không") {
        break;
    }

    if (coPhanHoi !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let tenBanDoc = prompt("Nhập tên bạn đọc (không được để trống):");
    if (tenBanDoc === null || tenBanDoc === "") {
        console.log("Tên bạn đọc không hợp lệ");
        continue;
    }

    let maTheBanDoc = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");
    if (maTheBanDoc === null) {
        maTheBanDoc = "";
    }

    let loaiPhanHoi = +prompt(
            "Nhập loại phản hồi:\n" +
            "1 - Phàn nàn / Khiếu nại\n" +
            "2 - Đề xuất cải thiện\n" +
            "3 - Phản hồi tích cực / Khen ngợi"
        );

    if (!Number.isInteger(loaiPhanHoi) || loaiPhanHoi < 1 || loaiPhanHoi > 3) {
        console.log("Loại phản hồi không hợp lệ");
        continue;
    }

    let mucDoKhieuNai = 0;

    if (loaiPhanHoi === 1) {
        mucDoKhieuNai = +prompt(
                "Nhập mức độ khiếu nại:\n" +
                "1 - Nhẹ (có thể xử lý nhanh)\n" +
                "2 - Trung bình\n" +
                "3 - Nghiêm trọng (cần báo cáo lãnh đạo)"
            );

        if (!Number.isInteger(mucDoKhieuNai) || mucDoKhieuNai < 1 || mucDoKhieuNai > 3) {
            console.log("Mức độ khiếu nại không hợp lệ");
            continue;
        }
    }

    let noiDung = prompt("Nhập nội dung ngắn gọn (chỉ để tham khảo):");
    if (noiDung === null) {
        noiDung = "";
    }

    tongPhanHoi = tongPhanHoi + 1;

    if (loaiPhanHoi === 1 && mucDoKhieuNai === 3) {
        console.log("→ Chuyển ngay lãnh đạo xử lý - Khiếu nại nghiêm trọng");
        soKhieuNaiNghiemTrong = soKhieuNaiNghiemTrong + 1;
    } 
    else if (loaiPhanHoi === 1 && mucDoKhieuNai === 2) {
        console.log("→ Ghi nhận, xử lý trong ngày - Khiếu nại trung bình");
        soKhieuNaiTrungBinh = soKhieuNaiTrungBinh + 1;
    } 
    else if (loaiPhanHoi === 1 && mucDoKhieuNai === 1) {
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
        soKhieuNaiNhe = soKhieuNaiNhe + 1;
    } 
    else if (loaiPhanHoi === 2) {
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
        soDeXuatCaiThien = soDeXuatCaiThien + 1;
    } 
    else if (loaiPhanHoi === 3) {
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
        soPhanHoiTichCuc = soPhanHoiTichCuc + 1;
    }
}

console.log("===== BÁO CÁO CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại đã xử lý: " + tongPhanHoi);
console.log("Số khiếu nại nghiêm trọng (mức 3): " + soKhieuNaiNghiemTrong);
console.log("Số khiếu nại trung bình (mức 2): " + soKhieuNaiTrungBinh);
console.log("Số khiếu nại nhẹ (mức 1): " + soKhieuNaiNhe);
console.log("Số đề xuất cải thiện: " + soDeXuatCaiThien);
console.log("Số phản hồi tích cực: " + soPhanHoiTichCuc);

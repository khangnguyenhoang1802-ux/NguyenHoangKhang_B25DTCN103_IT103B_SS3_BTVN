let tongSoYeuCau = 0;
let soYeuCauThanhCong = 0;
let soYeuCauBiTuChoi = 0;
let soYeuCauChoXetDuyet = 0;

while (true) {

    let tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có / không)");

    if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
        break;
    }

    if (tiepTuc.toLowerCase() !== "có") {
        console.log("Thông tin không hợp lệ, vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let tenBanDoc = prompt("Nhập tên bạn đọc:");
    let maSach = prompt("Nhập mã sách:");
    let tenSach = prompt("Nhập tên sách:");
    let soNgayCho = +prompt("Nhập số ngày dự kiến chờ (>=1):");
    let mucUuTien = +prompt("Nhập mức ưu tiên (1-SV | 2-GV | 3-Đặc cách):");

    tongSoYeuCau++;

    if (
        tenBanDoc === null || tenBanDoc === "" || maSach === null || maSach === "" || tenSach === null || tenSach === "") {
        console.log("Thông tin không hợp lệ");
        soYeuCauBiTuChoi++;
        continue;
    }

    if (!Number.isInteger(soNgayCho) || soNgayCho < 1) {
        console.log("Số ngày chờ không hợp lệ");
        soYeuCauBiTuChoi++;
        continue;
    }

    if (mucUuTien !== 1 && mucUuTien !== 2 && mucUuTien !== 3) {
        console.log("Mức ưu tiên không hợp lệ");
        soYeuCauBiTuChoi++;
        continue;
    }

    if (soNgayCho > 45) {
        console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        soYeuCauBiTuChoi++;
    }
    else if (mucUuTien === 3) {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        soYeuCauThanhCong++;
    }
    else if (mucUuTien === 2 && soNgayCho <= 30) {
        console.log("Đặt trước thành công - Ưu tiên giảng viên / nghiên cứu");
        soYeuCauThanhCong++;
    }
    else if (mucUuTien === 1 && soNgayCho <= 21) {
        console.log("Đặt trước thành công");
        soYeuCauThanhCong++;
    }
    else {
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        soYeuCauChoXetDuyet++;
    }
}

console.log("BÁO CÁO CUỐI CA");
console.log("Tổng số yêu cầu đã xử lý:", tongSoYeuCau);
console.log("Số yêu cầu đặt trước thành công:", soYeuCauThanhCong);
console.log("Số yêu cầu bị từ chối:", soYeuCauBiTuChoi);
console.log("Số yêu cầu chờ xét duyệt:", soYeuCauChoXetDuyet);

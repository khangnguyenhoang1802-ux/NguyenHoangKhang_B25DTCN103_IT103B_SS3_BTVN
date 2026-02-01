let successCount = 0;
let failCount = 0;

while (true) {
    let ask = prompt("Có yêu cầu gia hạn mới không? (có/không):");

    if (ask === null) {
        break;
    }

    ask = ask.toLowerCase();

    if (ask === "không") {
        break;
    } 
    else if (ask !== "có") {
        console.log("Thông tin không hợp lệ, vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let borrowerName = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");

    if (!borrowerName || !bookName) {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
        failCount++;
        continue;
    }

    let borrowedDays;
    do {
        borrowedDays = +prompt("Nhập số ngày đã mượn hiện tại (số nguyên >= 1):");
        if (!Number.isInteger(borrowedDays) || borrowedDays < 1) {
            console.log("Số ngày đã mượn không hợp lệ, vui lòng nhập lại");
        }
    } while (!Number.isInteger(borrowedDays) || borrowedDays < 1);

    let extendDays;
    do {
        extendDays = +prompt("Nhập số ngày muốn gia hạn thêm (số nguyên >= 1):");
        if (!Number.isInteger(extendDays) || extendDays < 1) {
            console.log("Số ngày gia hạn không hợp lệ, vui lòng nhập lại");
        }
    } while (!Number.isInteger(extendDays) || extendDays < 1);

    let totalDays = borrowedDays + extendDays;

    if (totalDays > 60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    } 
    else if (borrowedDays > 45) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    } 
    else {
        console.log("Gia hạn thành công");
        successCount++;
    }
}

console.log("THỐNG KÊ CA LÀM VIỆC");
console.log("Số lần gia hạn thành công: " + successCount);
console.log("Số lần gia hạn không thành công: " + failCount);

let totalBorrow = +prompt("Hôm nay có bao nhiêu lượt trả sách?");

let count = 0;
let lateCount = 0;

if (!Number.isInteger(totalBorrow) || totalBorrow <= 0) {
    console.log("Số lượt trả sách không hợp lệ");
} else {
    while (count < totalBorrow) {
        console.log("Lượt trả thứ " + (count + 1));

        let borrowerName = prompt("Nhập tên người trả: ");
        let bookName = prompt("Nhập tên sách: ");

        if (!borrowerName || !bookName) {
            console.log("Thông tin không hợp lệ");
            count++;
            continue;
        }

        let daysBorrowed;

        do {
            daysBorrowed = +prompt("Nhập số ngày đã mượn (số nguyên >= 1): ");

            if (!Number.isInteger(daysBorrowed) || daysBorrowed < 1) {
                console.log("Số ngày không hợp lệ, vui lòng nhập lại");
            }
        } while (!Number.isInteger(daysBorrowed) || daysBorrowed < 1);

        if (daysBorrowed <= 14) {
            console.log("Trả đúng hạn");
        } 
        else if (daysBorrowed <= 21) {
            console.log("Trả muộn nhẹ + Phạt nhắc nhở");
            lateCount++;
        } 
        else {
            console.log("Quá hạn nghiêm trọng + Cần ghi biên bản phạt");
            lateCount++;
        }

        count++;
    }

    console.log("Tổng số lượt trả sách: " + totalBorrow);
    console.log("Số lượt trả muộn (>= 15 ngày): " + lateCount);
}

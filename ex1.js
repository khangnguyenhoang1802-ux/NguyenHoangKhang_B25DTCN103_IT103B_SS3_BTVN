let totalBorrow = +prompt("Hôm nay có bao nhiêu lượt mượn sách?");

let count = 0;
let successBorrow = 0;

if (!Number.isInteger(totalBorrow) || totalBorrow <= 0) {
    console.log("Số lượt mượn không hợp lệ");
} else {
    while (count < totalBorrow) {
        console.log("Lượt mượn thứ " + (count + 1));

        let borrowerName = prompt("Nhập tên người mượn:");
        let bookName = prompt("Nhập tên sách:");
        let daysBorrowed = +prompt("Nhập số ngày mượn (1 - 30):");

        if (!borrowerName || !bookName) {
            console.log("Thông tin không hợp lệ");
        }
        else if (!Number.isInteger(daysBorrowed) || daysBorrowed < 1 || daysBorrowed > 30) {
            console.log("Số ngày mượn không hợp lệ");
        }
        else {
            if (daysBorrowed > 14) {
                console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
            } else {
                console.log("Mượn thành công");
                successBorrow++;
            }
        }
        count++;
    }
    console.log("Tổng số lượt mượn: " + totalBorrow);
}

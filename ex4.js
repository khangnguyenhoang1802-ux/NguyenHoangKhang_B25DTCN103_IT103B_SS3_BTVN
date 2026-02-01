let totalChecked = 0;
let lostCount = 0;
let outOfStockCount = 0;
let manyStockCount = 0;
let normalStockCount = 0;

while (true) {
    let ask = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không):");

    if (ask === null) {
        break;
    }

    ask = ask.toLowerCase();

    if (ask === "không") {
        break;
    }

    if (ask !== "có") {
        console.log("Bạn chỉ được nhập 'có' hoặc 'không'");
        continue;
    }

    let bookCode = "";

    do {
        bookCode = prompt("Nhập mã sách (không được để trống):");

        if (bookCode === null) {
            bookCode = "";
        }
        if (bookCode === "") {
            console.log("Mã sách không được để trống, vui lòng nhập lại");
        }
    } while (bookCode === "");

    let bookName = "";

    do {
        bookName = prompt("Nhập tên sách (không được để trống):");

        if (bookName === null) {
            bookName = "";
        }
        if (bookName === "") {
            console.log("Tên sách không được để trống, vui lòng nhập lại");
        }
    } while (bookName === "");

    let quantity;

    do {
        quantity = +prompt("Nhập số lượng thực tế trong kho (số nguyên >= 0):");

        if (!Number.isInteger(quantity) || quantity < 0) {
            console.log("Số lượng không hợp lệ, vui lòng nhập lại");
        }
    } while (!Number.isInteger(quantity) || quantity < 0);

    let status;

    do {
        status = Number(prompt("Nhập tình trạng sách (1: Bình thường / 2: Mất):"));

        if (status !== 1 && status !== 2) {
            console.log("Tình trạng không hợp lệ, vui lòng nhập 1 hoặc 2");
        }
    } while (status !== 1 && status !== 2);

    totalChecked = totalChecked + 1;

    if (status === 2) {
        console.log("Kết quả: Sách mất");
        lostCount = lostCount + 1;
    } else {
        if (quantity === 0) {
            console.log("Kết quả: Sách hết (vẫn còn trong hệ thống)");
            outOfStockCount = outOfStockCount + 1;
        } else {
            if (quantity >= 10) {
                console.log("Kết quả: Sách tồn kho nhiều");
                manyStockCount = manyStockCount + 1;
            } else {
                console.log("Kết quả: Sách tồn kho bình thường");
                normalStockCount = normalStockCount + 1;
            }
        }
    }
}

console.log("BÁO CÁO KIỂM KÊ");
console.log("Tổng số sách đã kiểm kê: " + totalChecked + " cuốn");
console.log("Số sách mất: " + lostCount + " cuốn");
console.log("Số sách hết hàng: " + outOfStockCount + " cuốn");


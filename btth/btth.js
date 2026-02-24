const players = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

let choice;

do {
    choice = Number(prompt(`--- QUẢN LÝ ĐỘI BÓNG ---
1. Xem danh sách
2. Tìm kiếm (Find)
3. Lọc vị trí (Filter)
4. Tổng bàn thắng (Reduce)
5. Kiểm tra hiệu suất (Some/Every)
0. Thoát chương trình`));

    switch (choice) {
        case 1:
            showPlayers();
            break;
        case 2:
            searchPlayer();
            break;
        case 3:
            filterPlayers();
            break;
        case 4:
            sumGoals();
            break;
        case 5:
            checkGoals();
            break;
        case 0:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
    }
} while (choice !== 0);


function showPlayers() {
    console.log("--- DANH SÁCH ĐỘI BÓNG ---");
    players.forEach(player => {
        console.log(`${player[0]} (${player[2]}) - ${player[1]} bàn`);
    });
}


function searchPlayer() {
    const name = prompt("Nhập tên cầu thủ cần tìm:");
    if (!name) return;

    const result = players.find(player =>
        player[0].toLowerCase().includes(name.toLowerCase())
    );

    if (result) {
        console.log(`Tìm thấy: ${result[0]} - ${result[2]} - ${result[1]} bàn`);
    } else {
        console.log("Không tìm thấy cầu thủ.");
    }
}


function filterPlayers() {
    const position = prompt("Nhập vị trí (FW/MF/DF/GK):");
    if (!position) return;

    const pos = position.toUpperCase();

    const list = players.filter(player =>
        player[2] === pos
    );

    console.log(`--- Kết quả (${pos}) ---`);

    if (list.length > 0) {
        list.forEach(player => {
            console.log(`${player[0]} - ${player[1]} bàn`);
        });
    } else {
        console.log("Không có cầu thủ nào.");
    }
}


function sumGoals() {
    const total = players.reduce((sum, player) =>
        sum + player[1], 0
    );

    console.log(`Tổng số bàn thắng: ${total}`);
}


function checkGoals() {

    const hasZero = players.some(player =>
        player[1] === 0
    );

    const allPositive = players.every(player =>
        player[1] > 0
    );

    if (hasZero) {
        console.log("Có cầu thủ chưa ghi bàn.");
    }

    if (allPositive) {
        console.log("Tất cả cầu thủ đều ghi bàn.");
    } else {
        console.log("Không phải tất cả cầu thủ đều ghi bàn.");
    }
}
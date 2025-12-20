// ===== TẠO DANH SÁCH NGÀY (7 NGÀY TỚI) =====
const dateSelect = document.getElementById("dateSelect");

const weekdays = [
  "Chủ nhật",
  "Thứ 2",
  "Thứ 3",
  "Thứ 4",
  "Thứ 5",
  "Thứ 6",
  "Thứ 7",
];

for (let i = 0; i < 7; i++) {
  const date = new Date();
  date.setDate(date.getDate() + i);

  const dayName = weekdays[date.getDay()];
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");

  const option = document.createElement("option");
  option.value = `${day}/${month}`;
  option.textContent = `${dayName} - ${day}/${month}`;

  dateSelect.appendChild(option);
}

// Lấy id phim từ URL
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

// Tìm phim tương ứng
const movie = movies.find((m) => m.id == movieId);

// Hiển thị tên phim
document.getElementById("movieName").innerText = movie.title;

// Xử lý khi bấm đặt vé
document.getElementById("bookBtn").addEventListener("click", function () {
  const quantity = document.getElementById("quantity").value;
  const date = document.getElementById("dateSelect").value;
  const time = document.getElementById("time").value;

  const total = quantity * movie.price;

  // Hiển thị kết quả đặt vé (demo)
  document.getElementById("result").innerHTML = `
    <p>🎬 Phim: <b>${movie.title}</b></p>
    <p>📅 Ngày chiếu: <b>${date}</b></p>
    <p>⏰ Suất chiếu: <b>${time}</b></p>
    <p>🎟️ Số vé: <b>${quantity}</b></p>
    <p>💰 Tổng tiền: <b>${total.toLocaleString()} VNĐ</b></p>
  `;
});

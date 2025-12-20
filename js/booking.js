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
  const time = document.getElementById("time").value;

  const total = quantity * movie.price;

  // Hiển thị kết quả đặt vé (demo)
  document.getElementById("result").innerHTML = `
    <p>🎬 Phim: <b>${movie.title}</b></p>
    <p>⏰ Suất chiếu: <b>${time}</b></p>
    <p>🎟️ Số vé: <b>${quantity}</b></p>
    <p>💰 Tổng tiền: <b>${total.toLocaleString()} VNĐ</b></p>
  `;
});

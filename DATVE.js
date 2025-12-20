  function book() {
    const movie = document.getElementById("movie");
    const price = movie.value;
    const movieName = movie.options[movie.selectedIndex].text;
    const time = document.getElementById("time").value;
    const quantity = document.getElementById("quantity").value;

    const total = price * quantity;

    document.getElementById("result").innerHTML = `
      <p>🎬 Phim: <b>${movieName}</b></p>
      <p>⏰ Suất: <b>${time}</b></p>
      <p>🎟️ Số vé: <b>${quantity}</b></p>
      <p>💰 Tổng tiền: <b>${total.toLocaleString()} VNĐ</b></p>
    `;
  }
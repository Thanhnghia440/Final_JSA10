// Bắt sự kiện submit form đăng ký
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn reload trang

  // Lấy dữ liệu người dùng nhập
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validate dữ liệu
  if (username.length < 6) {
    alert("Username tối thiểu 6 ký tự");
    return;
  }

  if (password.length < 8) {
    alert("Mật khẩu tối thiểu 8 ký tự");
    return;
  }

  // Lấy danh sách user từ localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Kiểm tra trùng username hoặc email
  const isExist = users.find(
    (u) => u.username === username || u.email === email
  );

  if (isExist) {
    alert("User hoặc Email đã tồn tại");
    return;
  }

  // Lưu user mới
  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công!");
  window.location.href = "login.html";
});

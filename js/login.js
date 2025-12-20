// Bắt submit form đăng nhập
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // account có thể là username hoặc email
  const account = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Lấy danh sách user
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Kiểm tra đăng nhập
  const user = users.find(
    (u) =>
      (u.username === account || u.email === account) && u.password === password
  );

  if (!user) {
    alert("Sai tài khoản hoặc mật khẩu");
    return;
  }

  // Lưu user đang đăng nhập
  localStorage.setItem("currentUser", JSON.stringify(user));
  alert("Đăng nhập thành công!");
  window.location.href = "index.html";
});

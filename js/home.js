const movieGrid = document.querySelector(".movie-grid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const clearBtn = document.getElementById("clearBtn");

let currentList = [...movies]; // danh sách phim đang hiển thị

// ===== Render phim =====
function renderMovies(list) {
  movieGrid.innerHTML = "";

  if (list.length === 0) {
    movieGrid.innerHTML = "<p>❌ Không tìm thấy phim</p>";
    return;
  }

  list.forEach((movie) => {
    const div = document.createElement("div");
    div.className = "movie-item";

    div.innerHTML = `
      <img src="${movie.img}">
      <div class="movie-info">
        <h4>${movie.title}</h4>
        <div class="movie-meta">
          ⭐ Rating: ${movie.rating} <br>
          📅 Năm: ${movie.year}
        </div>
        <a href="booking.html?id=${movie.id}" class="btn-book">Đặt vé</a>
      </div>
    `;

    movieGrid.appendChild(div);
  });
}

// ===== Áp dụng filter + sort =====
function applyFilterAndSort() {
  const keyword = searchInput.value.toLowerCase().trim();

  // 1. Filter
  currentList = movies.filter((movie) =>
    movie.title.toLowerCase().includes(keyword)
  );

  // 2. Sort
  const sortValue = sortSelect.value;

  if (sortValue === "rating-desc") {
    currentList.sort((a, b) => b.rating - a.rating);
  } else if (sortValue === "rating-asc") {
    currentList.sort((a, b) => a.rating - b.rating);
  } else if (sortValue === "year-desc") {
    currentList.sort((a, b) => b.year - a.year);
  } else if (sortValue === "year-asc") {
    currentList.sort((a, b) => a.year - b.year);
  }

  renderMovies(currentList);
}

// ===== Event =====
searchInput.addEventListener("input", applyFilterAndSort);
sortSelect.addEventListener("change", applyFilterAndSort);

// ===== Clear =====
clearBtn.addEventListener("click", function () {
  searchInput.value = "";
  sortSelect.value = "";
  currentList = [...movies];
  renderMovies(currentList);
});

// ===== Load ban đầu =====
renderMovies(movies);

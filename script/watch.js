const API_KEY = "c6c82352c5a5d72e70e4157eaf7c6443";

const params = new URLSearchParams(window.location.search);

const id = params.get("id");
const type = params.get("type");

async function loadContent() {
  const response = await fetch(
    `https://api.themoviedb.org/3/${type}/${id}?api_key=${API_KEY}`,
  );

  const data = await response.json();

  document.getElementById("title").textContent =
    data.title || data.name || "No title";

  document.getElementById("description").textContent =
    data.overview || "No description available";

  document.getElementById("rating").textContent = data.vote_average
    ? `⭐ ${data.vote_average.toFixed(1)}`
    : "No rating";

  if (data.backdrop_path) {
    document.getElementById("hero").style.backgroundImage =
      `url(https://image.tmdb.org/t/p/original${data.backdrop_path})`;
  }
}

loadContent();
const container = document.querySelector(".grid");

async function getMoreMovies() {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
  );

  const data = await res.json();

  data.results.slice(0, 12).forEach((movie) => {
    container.innerHTML += `
      <a href="watch.html?type=${type}&id=${movie.id}" class="card">
        <img src="https://image.tmdb.org/t/p/w500${movie.backdrop_path}">
        <div class="card-overlay">
          <h3>${movie.title}</h3>
          <p>⭐ ${movie.vote_average.toFixed(1)}</p>
        </div>
      </a>
    `;
  });
}

getMoreMovies();
document.addEventListener("DOMContentLoaded", () => {
  const API_KEY = "c6c82352c5a5d72e70e4157eaf7c6443";

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const type = params.get("type");

  const watch = document.querySelector(".watch-btn");
  const container1 = document.getElementById("trailer");

  let isOpen = false;

  watch.addEventListener("click", async () => {
    if (isOpen) {
      container1.innerHTML = "";
      isOpen = false;
      return;
    }

    const res = await fetch(
      `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}`,
    );

    const data = await res.json();

    const trailer = data.results.find(
      (v) => v.site === "YouTube" && v.type === "Trailer",
    );

    container1.innerHTML = `
      <iframe
        width="100%"
        height="400"
        src="https://www.youtube.com/embed/${trailer.key}?autoplay=1"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
      ></iframe>
    `;

    isOpen = true;
  });
});
function menuPhone() {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
menuPhone();

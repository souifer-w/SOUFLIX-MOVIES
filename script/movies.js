async function getApiTrending() {
  const container = document.querySelector(".js-movies-grids");
  const response = await fetch(
    `https://api.themoviedb.org/3/trending/movie/week?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  data.results.forEach((result) => {
    container.innerHTML += `
    
    <a href="watch.html?type=movie&id=${result.id}" class="poster">
         <div class="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
              alt="${result.title}"
            />
            <p class="movie-title">${result.title}</p>
          </div>
   </a>
`;
  });
  console.log(data);
}

async function searchMovie() {
  const btnsearch = document.getElementById("search");
  btnsearch.addEventListener("click", () => {
    searchMovie();
  });
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("input", () => {
    const search = searchInput.value.toLowerCase();

    document.querySelectorAll(".movie-card").forEach((card) => {
      const title = card
        .querySelector(".movie-title")
        .textContent.toLowerCase();

      card.parentElement.style.display = title.includes(search)
        ? "block"
        : "none";
    });
  });
}
searchMovie();
getApiTrending();
async function getApiPprpular() {
  const container = document.querySelector(".js-movies-grids2");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();

  data.results.forEach((result) => {
    const match = Math.round(result.vote_average * 10);
    const genres = {
      28: "Action",
      53: "Thriller",
      35: "Comedy",
      27: "Horror",
      18: "Drama",
      80: "Crime",
      9648: "Mystery",
      878: "Science Fiction",
      10751: "Family",
    };
    const movieGenres = result.genre_ids
      .slice(0, 2)
      .map((id) => genres[id])
      .join(" • ");
    container.innerHTML += `
    <a href="watch.html?type=movie&id=${result.id}" class="poster">
       <div class="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
              alt="Interstellar"
            />
            <p class="movie-title">${result.title}</p>
             <h5><span>${match}% Match</span> ${movieGenres}</h5>
          </div>
      </a>
`;
  });
}
getApiPprpular();

function menuPhone() {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
menuPhone();

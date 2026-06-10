async function getApiTopM() {
  const container = document.querySelector(".js-movies-grids1");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/top_rated?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top10 = data.results.slice(0, 10);
  top10.forEach((result, i) => {
    container.innerHTML += `
    <article>
            <span>${i + 1}</span
            ><img
              src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
              alt="${result.title}"
            />
          </article>
`;
  });
  console.log(data);
}
getApiTopM();

async function getApiNew() {
  const container = document.querySelector(".category-grid");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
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
    16: "Animation",
    14: "Fantasy",
  };

  data.results.forEach((result, i) => {
    const movieGenres = result.genre_ids.slice(0, 1).map((id) => genres[id]);
    container.innerHTML += `
    
    <a href="watch.html?type=movie&id=${result.id}" class="poster">
      <article
            style="
              --image: url('https://image.tmdb.org/t/p/w500${result.backdrop_path}')"
            "
          >
            <h3>${movieGenres}</h3>
          </article>
       </a>
`;
  });
  console.log(data);
}
getApiNew();
function menuPhone() {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
menuPhone();

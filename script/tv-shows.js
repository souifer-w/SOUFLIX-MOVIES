async function getApiTv() {
  const container = document.querySelector(".js-movies-grids3");
  const response = await fetch(
    `https://api.themoviedb.org/3/trending/tv/week?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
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
  };

  data.results.forEach((result, i) => {
    const movieGenres = result.genre_ids.slice(0, 1).map((id) => genres[id]);
    container.innerHTML += `
    <a href="watch.html?type=movie&id=${result.id}" class="poster">
     <article class="poster">
    <img
      src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
      alt="${result.name}"
    />
    <div>
      <h3>${result.name}</h3>
      <p>
        <span>${result.first_air_date}</span> ${movieGenres}
      </p>
    </div>
  </article>
  </a>
`;
  });
  console.log(data);
}
getApiTv();
function menuPhone() {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
menuPhone();

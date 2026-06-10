async function getApiTrending() {
  const container = document.querySelector(".title-row");
  const response = await fetch(
    `https://api.themoviedb.org/3/trending/movie/week?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top10 = data.results.slice(0, 10);
  top10.forEach((result) => {
    container.innerHTML += `
    <a href="watch.html?type=movie&id=${result.id}" class="poster">
   <article
  
    class="title-card"
    style="--image: url('https://image.tmdb.org/t/p/w500${result.backdrop_path}')"
  >
    <div class="card-overlay">
      <h3>${result.title}</h3>
      <p>${result.original_title}</p>
    </div>
  </article> 
  </a>
`;
  });
  console.log(data);
}
getApiTrending();
async function getApiPprpular() {
  const container = document.querySelector(".poster-grid");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top10 = data.results.slice(0, 10);

  top10.forEach((result) => {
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
      <article class="poster">
            <img
              src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
              alt="${result.title}"
            />
            <div>
              <h3>${result.title}</h3>
              <p><span>${match}% Match</span> ${movieGenres}</p>
            </div>
          </article>
        </a>
`;
  });
  console.log(data);
}
getApiPprpular();
async function getApiTopM() {
  const container = document.querySelector(".top-ten");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/top_rated?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top5 = data.results.slice(0, 5);
  top5.forEach((result, i) => {
    container.innerHTML += `
<a href="watch.html?type=movie&id=${result.id}" class="poster">
    <article>
            <span>${i + 1}</span
            ><img
              src="https://image.tmdb.org/t/p/w500${result.backdrop_path}"
              alt="${result.title}"
            />
          </article>
       </a>
`;
  });
  console.log(data);
}
getApiTopM();
async function getApiTv() {
  const container = document.querySelector(".js-poster");
  const response = await fetch(
    `https://api.themoviedb.org/3/trending/tv/week?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top5 = data.results.slice(0, 5);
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

  top5.forEach((result, i) => {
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
async function getApiNew() {
  const container = document.querySelector(".category-grid");
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=c6c82352c5a5d72e70e4157eaf7c6443`,
  );
  const data = await response.json();
  const top5 = data.results.slice(0, 6);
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

  top5.forEach((result, i) => {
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
const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;

  hero.style.setProperty("--bg-x", `${x}px`);
  hero.style.setProperty("--bg-y", `${y}px`);
});
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
function menuPhone() {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
menuPhone();

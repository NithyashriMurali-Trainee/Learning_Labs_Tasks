async function searchMovie() {
    const query = document.getElementById("movieInput").value.trim();
    const results = document.getElementById("results");

    if (!query) {
        results.innerHTML = "<p>Please enter a movie name.</p>";
        return;
    }

    results.innerHTML = "<p>Searching...</p>";

    const API_KEY = "fc28ec7132feaa74895bd9ac0d083106";

    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${API_KEY}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (!data.results || data.results.length === 0) {
            results.innerHTML = "<p>No movies found.</p>";
            return;
        }

        results.innerHTML = "";
        data.results.forEach(movie => {
            const poster = movie.poster_path
                ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                : "https://via.placeholder.com/200x300";

            results.innerHTML += `
                <div class="card">
                    <img src="${poster}">
                    <h3>${movie.title}</h3>
                    <p>${movie.release_date ? movie.release_date.slice(0,4) : "Year Unknown"}</p>
                    <p>⭐ Rating: ${movie.vote_average}</p>
                </div>
            `;
        });

    } catch (err) {
        results.innerHTML = "<p>Error fetching movie data.</p>";
    }
}

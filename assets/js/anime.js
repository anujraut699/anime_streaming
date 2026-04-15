// ===============================
// LOAD SELECTED ANIME
// ===============================
const anime = JSON.parse(localStorage.getItem("selectedAnime"));

const animeTitle = document.getElementById("animeTitle");
const animePoster = document.getElementById("animePoster");
const animeGenre = document.getElementById("animeGenre");
const episodesContainer = document.getElementById("episodesContainer");

// Redirect if no data
if (!anime) {
    window.location.href = "index.html";
}

// Set anime info
animeTitle.textContent = anime.title;
animePoster.src = anime.poster;
animeGenre.textContent = anime.genre;

// ===============================
// RENDER EPISODES
// ===============================
// ===============================
// VARIABLES
// ===============================
const episodeSearch = document.getElementById("episodeSearch");
const clearEpisodeBtn = document.getElementById("clearEpisodeBtn");
const filterBtns = document.querySelectorAll(".filter-btn");
const noEpisodeResults = document.getElementById("noEpisodeResults");

let currentFilter = "all";

// ===============================
// RENDER EPISODES
// ===============================
function renderEpisodes(filter = "") {

    episodesContainer.innerHTML = "";

    let count = 0;

    anime.episodes.forEach(ep => {

        const text = `${ep.episodeName} ${ep.type}`.toLowerCase();

        // search filter
        if (!text.includes(filter.toLowerCase())) return;

        // type filter
        if (currentFilter !== "all" && ep.type !== currentFilter) return;

        count++;

        const card = document.createElement("div");
        card.classList.add("episode-card");

        card.innerHTML = `
            <div class="tag">${ep.type}</div>
            <div class="card-content">
                <div class="card-title">
                    Episode ${ep.episode}
                </div>
                <div class="card-info">
                    ${ep.episodeName}
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            const fullEpisode = {
                ...ep,
                title: anime.title
            };

            localStorage.setItem("currentEpisode", JSON.stringify(fullEpisode));
            window.location.href = "player.html";
        });

        episodesContainer.appendChild(card);
    });

    noEpisodeResults.style.display = count === 0 ? "block" : "none";
}

// ===============================
// SEARCH
// ===============================
episodeSearch.addEventListener("input", () => {
    renderEpisodes(episodeSearch.value);
});

// CLEAR
clearEpisodeBtn.addEventListener("click", () => {
    episodeSearch.value = "";
    renderEpisodes("");
});

// ===============================
// FILTER
// ===============================
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentFilter = btn.dataset.type;

        renderEpisodes(episodeSearch.value);
    });
});

// INITIAL LOAD
renderEpisodes();

// ===============================
// BACK BUTTON
// ===============================
function goBack() {
    window.location.href = "index.html";
}
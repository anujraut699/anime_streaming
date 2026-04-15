// ================================
// MAIN.JS - HOMEPAGE LOGIC
// ================================

const episodesContainer = document.getElementById("episodesContainer");
const continueContainer = document.getElementById("continueContainer");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const noResults = document.getElementById("noResults");

let currentFilter = "all";
// ================================
// RENDER ALL EPISODES
// ================================
// ===============================
// RENDER ANIME LIST
// ===============================
const animeContainer = document.getElementById("animeContainer");

function renderAnime(filter = "") {

    animeContainer.innerHTML = "";

    let count = 0;

    animeList.forEach(anime => {

        const text = `${anime.title} ${anime.genre}`.toLowerCase();

        if (!text.includes(filter.toLowerCase())) return;

        count++;

        const card = document.createElement("div");
        card.classList.add("anime-card");

        card.innerHTML = `
            <img src="${anime.poster}">
            <div class="anime-content">
                <div class="anime-title">${anime.title}</div>
                <div class="anime-genre">${anime.genre}</div>
            </div>
        `;

        // Click → open anime page
        card.addEventListener("click", () => {
            localStorage.setItem("selectedAnime", JSON.stringify(anime));
            window.location.href = "anime.html";
        });

        animeContainer.appendChild(card);
    });

    // No results
    const noResults = document.getElementById("noResults");
    if (noResults) {
        noResults.style.display = count === 0 ? "block" : "none";
    }
}
// SEARCH INPUT
searchInput.addEventListener("input", () => {
    renderAnime(searchInput.value);
});

// CLEAR BUTTON
clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderEpisodes("");
});

// ================================
// CONTINUE WATCHING SECTION
// ================================
function renderContinueWatching() {

    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};

    Object.keys(savedProgress).forEach(id => {
        const episodeData = episodes.find(ep => ep.id == id);
        if (!episodeData) return;

        const continueCard = document.createElement("div");
        continueCard.classList.add("continue-card");

        continueCard.innerHTML = `
            <img src="${episodeData.poster}">
            <p>
                ${episodeData.title}<br>
                S${episodeData.season} • E${episodeData.episode}
            </p>
        `;

        continueCard.addEventListener("click", () => {
            localStorage.setItem("currentEpisode", JSON.stringify(episodeData));
            window.location.href = "player.html";
        });

        continueContainer.appendChild(continueCard);
    });
}

// ================================
// INIT
// ================================
renderAnime();
renderContinueWatching();

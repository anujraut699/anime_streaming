// ================================
// MAIN.JS - HOMEPAGE LOGIC
// ================================

const episodesContainer = document.getElementById("episodesContainer");
const continueContainer = document.getElementById("continueContainer");

// ================================
// RENDER ALL EPISODES
// ================================
function renderEpisodes() {
    episodes.forEach(ep => {

        const card = document.createElement("div");
        card.classList.add("episode-card");

        // Get progress from localStorage
        const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
        const progress = savedProgress[ep.id] ? savedProgress[ep.id].progress : 0;

        card.innerHTML = `
            <div class="tag">${ep.type}</div>
            <img src="${ep.poster}" alt="${ep.title}">
            <div class="card-content">
                <div class="card-title">${ep.title}</div>
                <div class="card-info">
                    Season ${ep.season} • Episode ${ep.episode}
                    <br>
                    ${ep.episodeName}
                </div>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar" style="width:${progress}%"></div>
            </div>
        `;

        // Click → Go to player page
        card.addEventListener("click", () => {
            localStorage.setItem("currentEpisode", JSON.stringify(ep));
            window.location.href = "player.html";
        });

        episodesContainer.appendChild(card);
    });
}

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
renderEpisodes();
renderContinueWatching();
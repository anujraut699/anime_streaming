// =======================================
// PLAYER.JS - STREAMING ENGINE LOGIC
// =======================================

const video = document.getElementById("videoPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const progressBar = document.getElementById("progressBar");
const volumeControl = document.getElementById("volumeControl");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const pipBtn = document.getElementById("pipBtn");
const downloadBtn = document.getElementById("downloadBtn");
const backBtn = document.getElementById("backBtn");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");

const animeTitle = document.getElementById("animeTitle");
const episodeName = document.getElementById("episodeName");
const episodeMeta = document.getElementById("episodeMeta");

// ===============================
// LOAD CURRENT EPISODE
// ===============================
const currentEpisode = JSON.parse(localStorage.getItem("currentEpisode"));

if (!currentEpisode) {
    window.location.href = "index.html";
}

// Set video source
video.src = currentEpisode.video;

// Set episode info
animeTitle.textContent = currentEpisode.title;
episodeName.textContent = currentEpisode.episodeName;
episodeMeta.textContent =
    `Season ${currentEpisode.season} • Episode ${currentEpisode.episode} • ${currentEpisode.type}`;

// ===============================
// PLAY / PAUSE
// ===============================
playPauseBtn.addEventListener("click", () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

video.addEventListener("play", () => {
    playPauseBtn.textContent = "⏸";
});

video.addEventListener("pause", () => {
    playPauseBtn.textContent = "▶";
});

// ===============================
// PROGRESS BAR
// ===============================
video.addEventListener("timeupdate", () => {
    const percentage = (video.currentTime / video.duration) * 100;
    progressBar.value = percentage;

    // Save progress
    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
    savedProgress[currentEpisode.id] = {
        progress: percentage,
        time: video.currentTime
    };
    localStorage.setItem("progress", JSON.stringify(savedProgress));
});

progressBar.addEventListener("input", () => {
    video.currentTime = (progressBar.value / 100) * video.duration;
});

// Restore saved time
window.addEventListener("load", () => {
    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
    if (savedProgress[currentEpisode.id]) {
        video.currentTime = savedProgress[currentEpisode.id].time;
    }
});

// ===============================
// VOLUME
// ===============================
volumeControl.addEventListener("input", () => {
    video.volume = volumeControl.value;
});

// ===============================
// FULLSCREEN
// ===============================
fullscreenBtn.addEventListener("click", () => {
    if (video.requestFullscreen) {
        video.requestFullscreen();
    }
});

// ===============================
// PICTURE IN PICTURE
// ===============================
pipBtn.addEventListener("click", async () => {
    if (document.pictureInPictureEnabled) {
        await video.requestPictureInPicture();
    }
});

// ===============================
// DOWNLOAD
// ===============================
downloadBtn.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = video.src;
    a.download = "";
    a.click();
});

// ===============================
// BACK BUTTON
// ===============================
backBtn.addEventListener("click", () => {
    video.pause();
    window.location.href = "index.html";
});

// ===============================
// AUTO PAUSE ON TAB INACTIVE
// ===============================
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        video.pause();
    }
});

// ===============================
// AUTO PAUSE ON SCROLL
// ===============================
window.addEventListener("scroll", () => {
    video.pause();
});

// ===============================
// BUFFER LOADER
// ===============================
video.addEventListener("waiting", () => {
    loader.style.display = "block";
});

video.addEventListener("playing", () => {
    loader.style.display = "none";
});

// ===============================
// ERROR HANDLING
// ===============================
video.addEventListener("error", () => {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Error: Video could not be loaded. Please check file or network.";
});

// ===============================
// KEYBOARD SHORTCUTS
// ===============================
document.addEventListener("keydown", (e) => {

    switch (e.key) {
        case " ":
            e.preventDefault();
            video.paused ? video.play() : video.pause();
            break;

        case "ArrowRight":
            video.currentTime += 10;
            break;

        case "ArrowLeft":
            video.currentTime -= 10;
            break;

        case "f":
            if (video.requestFullscreen) {
                video.requestFullscreen();
            }
            break;

        case "m":
            video.muted = !video.muted;
            break;
    }
});
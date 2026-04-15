// =======================================
// PLAYER.JS - STREAMING ENGINE LOGIC
// =======================================

const video = document.getElementById("videoPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const progressBar = document.getElementById("progressBar");

const fullscreenBtn = document.getElementById("fullscreenBtn");
const pipBtn = document.getElementById("pipBtn");
const downloadBtn = document.getElementById("downloadBtn");
const backBtn = document.getElementById("backBtn");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");


const animeTitle = document.getElementById("animeTitle");
const episodeName = document.getElementById("episodeName");
const episodeMeta = document.getElementById("episodeMeta");
const backwardBtn = document.getElementById("backwardBtn");
const forwardBtn = document.getElementById("forwardBtn");
const controls = document.querySelector(".controls");
let hideTimeout;
const toggleControlsBtn = document.getElementById("toggleControlsBtn");

// ===============================
// LOAD CURRENT EPISODE
// ===============================
const currentEpisode = JSON.parse(localStorage.getItem("currentEpisode"));

if (!currentEpisode) {
    window.location.href = "index.html";
}

// Set video source
video.src = currentEpisode.video;

// ===============================
// SUBTITLE (FINAL FIX)
// ===============================
const trackElement = document.getElementById("subtitleTrack");

// Set subtitle file
if (currentEpisode.subtitles) {
    trackElement.src = currentEpisode.subtitles;
}

// Force load + enable subtitles
video.addEventListener("loadedmetadata", () => {

    if (video.textTracks.length > 0) {

        const track = video.textTracks[0];

        track.mode = "hidden"; // reset
        track.mode = "showing"; // force ON
    }
});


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


// ===============================
// FULLSCREEN TOGGLE (PRO)
// ===============================
const videoContainer = document.querySelector(".video-container");

fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        videoContainer.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

// Change icon based on state
document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        fullscreenBtn.textContent = "✖"; // exit icon
    } else {
        fullscreenBtn.textContent = "⛶"; // fullscreen icon
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.exitFullscreen && document.exitFullscreen();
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
    window.location.href = "download.html";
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
// 10s BACKWARD / FORWARD
// ===============================
backwardBtn.addEventListener("click", () => {
    video.currentTime = Math.max(0, video.currentTime - 10);
});

forwardBtn.addEventListener("click", () => {
    video.currentTime = Math.min(video.duration, video.currentTime + 10);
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

const subtitleBtn = document.getElementById("subtitleBtn");

// ===============================
// SUBTITLE TOGGLE (PRO)
// ===============================
subtitleBtn.addEventListener("click", () => {

    if (!video.textTracks.length) return;

    const track = video.textTracks[0];

    if (track.mode === "showing") {
        track.mode = "hidden";
        subtitleBtn.classList.remove("active");
    } else {
        track.mode = "showing";
        subtitleBtn.classList.add("active");
    }
});
// ===============================
// BASIC PROTECTION
// ===============================
document.addEventListener("contextmenu", e => e.preventDefault());

document.addEventListener("keydown", (e) => {
    if (
       e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.key === "u")
    ) {
        e.preventDefault();
    }
});

// ===============================
// AUTO HIDE CONTROLS
// ===============================
function showControls() {
    if (controlsLockedHidden) return;

    controls.classList.remove("hide");

    clearTimeout(hideTimeout);

    hideTimeout = setTimeout(() => {
        if (!video.paused && !controlsLockedHidden) {
            controls.classList.add("hide");
        }
    }, 3000);

    updateSubtitlePosition();
}

// ===============================
// SUBTITLE POSITION CONTROL
// ===============================
function updateSubtitlePosition() {

    if (!video.textTracks.length) return;

    const track = video.textTracks[0];

    try {
        // Move subtitles UP when controls visible
        if (!controls.classList.contains("hide")) {
            track.mode = "hidden";
            track.mode = "showing";
        } else {
            track.mode = "hidden";
            track.mode = "showing";
        }
    } catch (e) {}
}

// Show on mouse move (desktop)
videoContainer.addEventListener("mousemove", showControls);

// Show on touch (mobile)
videoContainer.addEventListener("touchstart", showControls);

// When video plays → start hiding timer
video.addEventListener("play", showControls);

// When paused → always show controls
video.addEventListener("pause", () => {
    controls.classList.remove("hide");
});

// ===============================
// FORMAT TIME (MM:SS)
// ===============================
function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
        .toString()
        .padStart(2, "0");

    return `${minutes}:${seconds}`;
}

video.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(video.duration);
});

video.addEventListener("timeupdate", () => {

    const percentage = (video.currentTime / video.duration) * 100;
    progressBar.value = percentage;

    // Update time UI
    currentTimeEl.textContent = formatTime(video.currentTime);

    // Save progress
    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
    savedProgress[currentEpisode.id] = {
        progress: percentage,
        time: video.currentTime
    };
    localStorage.setItem("progress", JSON.stringify(savedProgress));
});

// ===============================
// MANUAL CONTROL TOGGLE
// ===============================

// ===============================
// MANUAL CONTROL TOGGLE (FIXED)
// ===============================


let controlsLockedHidden = false;

toggleControlsBtn.addEventListener("click", () => {

    controlsLockedHidden = !controlsLockedHidden;

    if (controlsLockedHidden) {
        controls.classList.add("hide");
        videoContainer.classList.add("controls-hidden");
        toggleControlsBtn.textContent = "👁";
    } else {
        controls.classList.remove("hide");
        videoContainer.classList.remove("controls-hidden");
        toggleControlsBtn.textContent = "⚙";
    }

});

// ===============================
// HIDE CONTROLS ON CLICK OUTSIDE
// ===============================
// ===============================
// ===============================
// ===============================
// TOGGLE CONTROLS (FINAL WORKING)
// ===============================
const clickLayer = document.getElementById("clickLayer");

clickLayer.addEventListener("click", () => {

    if (controlsLockedHidden) return;

    const isHidden = controls.classList.contains("hide");

    if (isHidden) {
        controls.classList.remove("hide");
        videoContainer.classList.remove("controls-hidden");
        showControls();
    } else {
        controls.classList.add("hide");
        videoContainer.classList.add("controls-hidden");
    }

});

// ===============================
// DOUBLE TAP GESTURE (LEFT/RIGHT)
// ===============================
const gestureLayer = document.getElementById("gestureLayer");

let lastTap = 0;

gestureLayer.addEventListener("touchend", (e) => {

    const currentTimeTap = new Date().getTime();
    const tapGap = currentTimeTap - lastTap;

    if (tapGap < 300 && tapGap > 0) {

        const screenWidth = window.innerWidth;
        const tapX = e.changedTouches[0].clientX;

        if (tapX < screenWidth / 2) {
            // LEFT → BACKWARD
            video.currentTime = Math.max(0, video.currentTime - 10);
            showSkipIndicator("⏪ 10s");
        } else {
            // RIGHT → FORWARD
            video.currentTime = Math.min(video.duration, video.currentTime + 10);
            showSkipIndicator("10s ⏩");
        }

    }

    lastTap = currentTimeTap;
});

// ===============================
// SKIP INDICATOR (ANIMATION)
// ===============================
function showSkipIndicator(text) {

    const indicator = document.createElement("div");

    indicator.textContent = text;

    indicator.style.position = "absolute";
    indicator.style.top = "50%";
    indicator.style.left = "50%";
    indicator.style.transform = "translate(-50%, -50%)";
    indicator.style.background = "rgba(0,0,0,0.6)";
    indicator.style.color = "white";
    indicator.style.padding = "10px 15px";
    indicator.style.borderRadius = "10px";
    indicator.style.fontSize = "16px";
    indicator.style.zIndex = "20";

    videoContainer.appendChild(indicator);

    setTimeout(() => {
        indicator.remove();
    }, 600);
}
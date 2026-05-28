const video = document.getElementById('mainVid'),
    videoList = [
        {
            thumbnail: "aKkUo.jpg",
            title: "進撃の巨人　第一話",
            src: "@AnimesZone Shingeki No kyojin S1 - 01 VF.mkv"
        },
        {
            thumbnail: "boku.jpg",
            title: "進撃の巨人　第二話",
            src: "@AnimesZone Shingeki No kyojin S1 - 02 VF.mkv"
        },
        {
            thumbnail: "diver.jpg",
            title: "進撃の巨人　第三話",
            src: "@AnimesZone Shingeki No kyojin S1 - 03 VF.mkv"
        },
        {
            thumbnail: "kage.jpg",
            title: "進撃の巨人　第四話",
            src: "@AnimesZone Shingeki No kyojin S1 - 04 VF.mkv"
        },
        {
            thumbnail: "lip.jpg",
            title: "進撃の巨人　第五話",
            src: "@AnimesZone Shingeki No kyojin S1 - 05 VF.mkv"
        },
        {
            thumbnail: "tfol.jpg",
            title: "進撃の巨人　第六話",
            src: "@AnimesZone Shingeki No kyojin S1 - 06 VF.mkv"
        },
        {
            thumbnail: "dd.png",
            title: "進撃の巨人　第七話",
            src: ""
        },
        {
            thumbnail: "dd.png",
            title: "進撃の巨人　第八話",
            src: ""
        }
    ];

const progressArea = document.querySelector(".progress-area"),
    progressBar = document.querySelector(".progress-bar"),
    playPauseBtn = document.querySelector(".playpause"),
    prevBtn = document.querySelector("#prev"),
    nextBtn = document.querySelector("#next"),
    repeatBtn = document.querySelector("#repeat"),
    playlistBtn = document.querySelector("#playlist"),
    currentEl = document.querySelector(".current"),
    durationEl = document.querySelector(".duration"),
    volumeUpBtn = document.querySelector(".bi-volume-up"),
    volumeDownBtn = document.querySelector(".bi-volume-down"),
    volumeSlider = document.querySelector(".volume-slider"),
    volumeBar = document.querySelector(".volume-bar"),
    videoTitle = document.querySelector('.video-name');

let videoIndex = 1;

window.addEventListener('load', () => {
    loadVideo(videoIndex);
});

window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        const isVideoPaused = playPauseBtn.querySelector("i").classList.contains("bi-play-fill");
        isVideoPaused ? playVideo() : pauseVideo();
    }
    if (e.code === "ArrowRight") {
        e.preventDefault();
        const totalDur = video.duration;
        video.currentTime += 5;
        if (video.currentTime > totalDur) {
            nextBtn.click();
        }
    }
    if (e.code === "ArrowLeft") {
        e.preventDefault();
        const totalDur = video.duration;
        video.currentTime -= 5;
        if (video.currentTime < 0) {
            prevBtn.click();
        }
    }
    if (e.code === "ArrowUp") {
        e.preventDefault();
        volumeUp();
    }
    if (e.code === "ArrowDown") {
        e.preventDefault();
        volumeDown();
    }
});

volumeDownBtn.addEventListener("click", volumeDown);
volumeUpBtn.addEventListener("click", volumeUp);

function volumeUp() {
    video.volume += 0.05;
    if (video.volume > 1) {
        video.volume = 1;
    }
}

function volumeDown() {
    video.volume -= 0.05;
    if (video.volume < 0) {
        video.volume = 0;
    }
}

function loadVideo(index) {
    videoTitle.innerText = videoList[index - 1].title;
    video.src = `video/${videoList[index - 1].src}`;
}

function pauseVideo() {
    video.pause();
    playPauseBtn.querySelector("i").classList.add("bi-play-fill");
    playPauseBtn.querySelector("i").classList.remove("bi-pause-fill");
    document.body.style.animation = "gradientFlow 6s ease infinite";
}

function playVideo() {
    video.play().catch(err => {
        console.log("Playback failed or interrupted:", err);
    });
    playPauseBtn.querySelector("i").classList.add("bi-pause-fill");
    playPauseBtn.querySelector("i").classList.remove("bi-play-fill");
    document.body.style.animation = "none";
}

playPauseBtn.addEventListener("click", () => {
    const isVideoPaused = playPauseBtn.querySelector("i").classList.contains("bi-play-fill");
    isVideoPaused ? playVideo() : pauseVideo();
});

nextBtn.addEventListener("click", () => {
    videoIndex++;
    if (videoIndex > videoList.length) {
        videoIndex = 1;
    }
    loadVideo(videoIndex);
    playVideo();
});

prevBtn.addEventListener("click", () => {
    videoIndex--;
    if (videoIndex < 1) {
        videoIndex = videoList.length;
    }
    loadVideo(videoIndex);
    playVideo();
});

repeatBtn.addEventListener("click", () => {
    if (repeatBtn.classList.contains("bi-arrow-repeat")) {
        video.loop = true;
        repeatBtn.classList.replace("bi-arrow-repeat", "bi-repeat-1");
        repeatBtn.style.color = "var(--red)";
    } else {
        video.loop = false;
        repeatBtn.classList.replace("bi-repeat-1", "bi-arrow-repeat");
        repeatBtn.style.color = "white";
    }
});

video.addEventListener("ended", () => {
    if (video.loop === true) {
        playVideo();
    } else {
        nextBtn.click();
    }
});

video.addEventListener("loadedmetadata", () => {
    let totalDuration = video.duration;

    let minutes = Math.floor(totalDuration / 60);
    let seconds = Math.floor(totalDuration % 60);

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    durationEl.innerText = `${minutes}:${seconds}`;
});

video.addEventListener("timeupdate", () => {
    let currentTime = video.currentTime;
    let elapsedMinutes = Math.floor(currentTime / 60);
    let elapsedSeconds = Math.floor(currentTime % 60);

    if (elapsedSeconds < 10) {
        elapsedSeconds = "0" + elapsedSeconds;
    }

    currentEl.innerText = `${elapsedMinutes}:${elapsedSeconds}`;

    let progressPercentage = video.duration ? (currentTime / video.duration) * 100 : 0;
    progressBar.style.width = `${progressPercentage}%`;
});

progressArea.addEventListener("click", (e) => {
    let progressWidth = progressArea.clientWidth;
    let clickOffsetX = e.offsetX;
    if (video.duration) {
        video.currentTime = (clickOffsetX / progressWidth) * video.duration;
    }
});



// PART 1: The 'volumechange' observer
// This event fires whenever the video volume changes (via clicks, keys, or script).
// It acts as the "source of truth", keeping the visual bar perfectly synced with the actual volume.
video.addEventListener("volumechange", () => {
    // video.volume is always a decimal between 0.0 and 1.0.
    // We convert it to a percentage (0% to 100%) to set the visual bar height.
    let volumePercentage = video.volume * 100;
    volumeBar.style.height = `${volumePercentage}%`;
});

// PART 2: Vertical Slider Clicking & Dragging
// We use getBoundingClientRect() to calculate coordinates relative to the screen.
// This prevents a classic bug where clicking directly on the inner volume-bar 
// makes e.offsetY relative to the bar instead of the parent slider, causing the volume to jump wildly.
volumeSlider.addEventListener("click", (e) => {
    // Get the exact dimensions and position of the slider container on the screen
    let rect = volumeSlider.getBoundingClientRect();
    let sliderHeight = rect.height; // Total height of the slider track (220px)

    // Calculate vertical distance from the bottom of the slider track up to the clicked point.
    // e.clientY is the vertical coordinate of the click from the top of the viewport.
    // rect.bottom is the vertical coordinate of the bottom of the slider from the top of the viewport.
    let clickOffsetY = rect.bottom - e.clientY;

    // Convert the pixel offset to a ratio between 0.0 (muted) and 1.0 (max volume)
    let newVolume = clickOffsetY / sliderHeight;

    // Constrain volume bounds to be between 0.0 and 1.0
    if (newVolume < 0) newVolume = 0;
    if (newVolume > 1) newVolume = 1;

    // Updating the video volume automatically triggers the 'volumechange' event above,
    // which in turn updates the visual height of the volume bar.
    video.volume = newVolume;
});
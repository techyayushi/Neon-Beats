// ==========================================
// NEON BEATS MUSIC PLAYER
// SHUFFLE + REPEAT WORKING VERSION
// ==========================================


// ==========================================
// MAIN BUTTONS
// ==========================================

const playButton = document.getElementById("play-btn");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");


// ==========================================
// FIND SHUFFLE AND REPEAT BUTTONS
// ==========================================

// Find buttons based on the icon inside them
const shuffleButton = document.querySelector(
    '.control-btn .fa-shuffle'
)?.parentElement;

const repeatButton = document.querySelector(
    '.control-btn .fa-repeat'
)?.parentElement;


// ==========================================
// OTHER ELEMENTS
// ==========================================

const vinyl = document.getElementById("vinyl");
const visualizer = document.getElementById("visualizer");

const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const currentTimeDisplay =
    document.getElementById("current-time");

const durationDisplay =
    document.getElementById("duration");

const progress =
    document.getElementById("progress");

const progressDot =
    document.getElementById("progress-dot");

const tracks =
    document.querySelectorAll(".track");


// ==========================================
// AUDIO
// ==========================================

const audio = new Audio();

audio.preload = "metadata";


// ==========================================
// SONGS
// ==========================================

const songs = [

    {
        title: "Raabta",
        artist: "Bollywood",
        file: "raabta song.mpeg"
    },

    {
        title: "Sanorita",
        artist: "Bollywood",
        file: "sanorita.mpeg"
    },

    {
        title: "Sparrow Beat",
        artist: "Neon Beats",
        file: "sparrow beat.mpeg"
    }

];


// ==========================================
// PLAYER SETTINGS
// ==========================================

let currentTrack = 0;

let shuffleMode = false;

let repeatMode = false;


// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        String(secs).padStart(2, "0")
    );
}


// ==========================================
// UPDATE SONG INFORMATION
// ==========================================

function updateSongInfo() {

    const song = songs[currentTrack];

    if (songTitle) {
        songTitle.textContent = song.title;
    }

    if (artist) {
        artist.textContent = song.artist;
    }


    // Highlight active playlist song

    tracks.forEach((track, index) => {

        if (index === currentTrack) {

            track.classList.add("active");

        } else {

            track.classList.remove("active");

        }

    });
}


// ==========================================
// LOAD SONG
// ==========================================

function loadSong(index) {

    currentTrack = index;

    const song = songs[currentTrack];

    audio.pause();

    audio.currentTime = 0;

    audio.src = song.file;

    audio.load();

    updateSongInfo();


    // Reset progress

    if (progress) {
        progress.style.width = "0%";
    }

    if (progressDot) {
        progressDot.style.left = "0%";
    }

    if (currentTimeDisplay) {
        currentTimeDisplay.textContent = "0:00";
    }

    if (durationDisplay) {
        durationDisplay.textContent = "--:--";
    }


    // Reset button

    playButton.innerHTML =
        '<i class="fa-solid fa-play"></i>';


    if (vinyl) {
        vinyl.classList.remove("playing");
    }

    if (visualizer) {
        visualizer.classList.remove("active");
    }
}


// ==========================================
// PLAY
// ==========================================

function playMusic() {

    audio.play()
        .then(() => {

            playButton.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            if (vinyl) {
                vinyl.classList.add("playing");
            }

            if (visualizer) {
                visualizer.classList.add("active");
            }

        })
        .catch(error => {

            console.log(
                "Audio could not play:",
                error
            );

        });
}


// ==========================================
// PAUSE
// ==========================================

function pauseMusic() {

    audio.pause();

    playButton.innerHTML =
        '<i class="fa-solid fa-play"></i>';

    if (vinyl) {
        vinyl.classList.remove("playing");
    }

    if (visualizer) {
        visualizer.classList.remove("active");
    }
}


// ==========================================
// PLAY / PAUSE
// ==========================================

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

});


// ==========================================
// NEXT SONG
// ==========================================

function nextTrack() {

    let nextIndex;


    // SHUFFLE MODE

    if (shuffleMode) {

        // Choose random song
        // but don't choose current song

        if (songs.length === 1) {

            nextIndex = currentTrack;

        } else {

            do {

                nextIndex =
                    Math.floor(
                        Math.random() *
                        songs.length
                    );

            } while (
                nextIndex === currentTrack
            );

        }

    }


    // NORMAL MODE

    else {

        nextIndex =
            currentTrack + 1;

        if (
            nextIndex >= songs.length
        ) {

            nextIndex = 0;

        }

    }


    const wasPlaying =
        !audio.paused;


    loadSong(nextIndex);


    if (wasPlaying) {

        playMusic();

    }
}


// ==========================================
// PREVIOUS SONG
// ==========================================

function previousTrack() {

    let previousIndex;


    // SHUFFLE MODE

    if (shuffleMode) {

        if (songs.length === 1) {

            previousIndex = currentTrack;

        } else {

            do {

                previousIndex =
                    Math.floor(
                        Math.random() *
                        songs.length
                    );

            } while (
                previousIndex === currentTrack
            );

        }

    }


    // NORMAL MODE

    else {

        previousIndex =
            currentTrack - 1;

        if (previousIndex < 0) {

            previousIndex =
                songs.length - 1;

        }

    }


    const wasPlaying =
        !audio.paused;


    loadSong(previousIndex);


    if (wasPlaying) {

        playMusic();

    }
}


// ==========================================
// NEXT BUTTON
// ==========================================

nextButton.addEventListener("click", () => {

    nextTrack();

});


// ==========================================
// PREVIOUS BUTTON
// ==========================================

prevButton.addEventListener("click", () => {

    previousTrack();

});


// ==========================================
// SHUFFLE BUTTON
// ==========================================

if (shuffleButton) {

    shuffleButton.addEventListener("click", () => {

        shuffleMode = !shuffleMode;


        if (shuffleMode) {

            shuffleButton.classList.add("active");

            console.log("🔀 Shuffle ON");

        } else {

            shuffleButton.classList.remove("active");

            console.log("🔀 Shuffle OFF");

        }

    });

}


// ==========================================
// REPEAT BUTTON
// ==========================================

if (repeatButton) {

    repeatButton.addEventListener("click", () => {

        repeatMode = !repeatMode;


        if (repeatMode) {

            repeatButton.classList.add("active");

            console.log("🔁 Repeat ON");

        } else {

            repeatButton.classList.remove("active");

            console.log("🔁 Repeat OFF");

        }

    });

}


// ==========================================
// PLAYLIST CLICK
// ==========================================

tracks.forEach((track, index) => {

    track.addEventListener("click", () => {

        const wasPlaying =
            !audio.paused;

        loadSong(index);

        if (wasPlaying) {

            playMusic();

        }

    });

});


// ==========================================
// SONG DURATION
// ==========================================

audio.addEventListener(
    "loadedmetadata",
    () => {

        if (durationDisplay) {

            durationDisplay.textContent =
                formatTime(audio.duration);

        }

    }
);


// ==========================================
// PROGRESS
// ==========================================

audio.addEventListener(
    "timeupdate",
    () => {

        if (
            !audio.duration ||
            isNaN(audio.duration)
        ) {

            return;

        }


        const percentage =
            (
                audio.currentTime /
                audio.duration
            ) * 100;


        if (currentTimeDisplay) {

            currentTimeDisplay.textContent =
                formatTime(
                    audio.currentTime
                );

        }


        if (progress) {

            progress.style.width =
                percentage + "%";

        }


        if (progressDot) {

            progressDot.style.left =
                percentage + "%";

        }

    }
);


// ==========================================
// SONG FINISHED
// ==========================================

audio.addEventListener(
    "ended",
    () => {

        // REPEAT ON
        // Play the same song again

        if (repeatMode) {

            audio.currentTime = 0;

            playMusic();

        }

        // REPEAT OFF
        // Move to next song

        else {

            nextTrack();

        }

    }
);


// ==========================================
// START WITH FIRST SONG
// ==========================================

loadSong(0);
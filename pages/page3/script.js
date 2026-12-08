// =========================================
// WHAT HURT YOU, HURT ME
// PAGE 3 — AFTER YOU
// =========================================


// 01. AUDIO ELEMENT

const backgroundMusic =
    document.getElementById("background-music");


// 02. AUDIO SETTINGS

const MUSIC_VOLUME = 0.08;

const MUSIC_FADE_DURATION = 4000;

let audioFrame = null;

let musicStarted = false;

backgroundMusic.volume = 0;


// 03. SMOOTH MUSIC FADE IN

function fadeMusic() {

    const startTime = performance.now();

    function animate(timestamp) {

        const progress = Math.min(

            (timestamp - startTime)
            / MUSIC_FADE_DURATION,

            1

        );

        backgroundMusic.volume =
            MUSIC_VOLUME * progress;

        if (progress < 1) {

            audioFrame =
                requestAnimationFrame(animate);

        } else {

            audioFrame = null;

        }

    }

    audioFrame =
        requestAnimationFrame(animate);

}


// 04. PLAY BACKGROUND MUSIC

async function playMusic() {

    if (musicStarted) return;

    musicStarted = true;

    try {

        await backgroundMusic.play();

        fadeMusic();

    } catch (error) {

        musicStarted = false;

        console.log(
            "Waiting for viewer interaction."
        );

    }

}


// 05. AUTOMATIC MUSIC PLAYBACK

playMusic();


// Fallback if the browser blocks autoplay.
// No visible sound button is required.

document.addEventListener("click", playMusic);


// 06. STOP MUSIC WHEN LEAVING

window.addEventListener("pagehide", () => {

    backgroundMusic.pause();

    if (audioFrame !== null) {

        cancelAnimationFrame(audioFrame);

    }

});


// 07. RESTORE PAGE

window.addEventListener("pageshow", event => {

    if (event.persisted) {

        window.location.reload();

    }

});
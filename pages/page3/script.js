
// =========================================
// WHAT HURT YOU, HURT ME
// PAGE 3 — AFTER YOU
// =========================================


// 01. AUDIO ELEMENTS

const backgroundMusic =
    document.getElementById("background-music");

const endingAudio =
    document.getElementById("ending-audio");

const finalSentence =
    document.querySelector(".final-line-two");


// 02. AUDIO SETTINGS

const MUSIC_VOLUME = 0.15;

const MUSIC_FADE_DURATION = 4000;

const ENDING_VOLUME = 0.3;

const ENDING_FADE_DURATION = 3000;


// 03. AUDIO STATES

let musicStarted = false;

let endingStarted = false;

let endingReady = false;

let audioFrame = null;

let olderFadeFrame = null;

let leavingPage = false;


backgroundMusic.volume = 0;

endingAudio.volume = 0;

backgroundMusic.loop = false;

endingAudio.loop = false;


// =========================================
// 04. SHARED FADE IN FUNCTION
// =========================================

function fadeIn(audio, targetVolume, duration) {

    const startTime = performance.now();

    function animate(timestamp) {

        if (leavingPage) return;

        // Never fade background back in
        // after the final message

        if (audio === backgroundMusic && endingReady) {
            return;
        }

        const progress = Math.min(
            Math.max(
                (timestamp - startTime) / duration,
                0
            ),
            1
        );

        audio.volume = targetVolume * progress;

        if (progress < 1) {

            const frame =
                requestAnimationFrame(animate);

            if (audio === backgroundMusic) {
                audioFrame = frame;
            } else {
                olderFadeFrame = frame;
            }

        }

    }

    const frame =
        requestAnimationFrame(animate);

    if (audio === backgroundMusic) {
        audioFrame = frame;
    } else {
        olderFadeFrame = frame;
    }

}


// =========================================
// 05. PLAY BACKGROUND MUSIC
// =========================================

async function playMusic() {

    if (
        musicStarted ||
        endingReady ||
        leavingPage
    ) return;

    musicStarted = true;

    try {

        await backgroundMusic.play();

        if (endingReady || leavingPage) {

            backgroundMusic.pause();

            return;

        }

        fadeIn(
            backgroundMusic,
            MUSIC_VOLUME,
            MUSIC_FADE_DURATION
        );

        console.log("Background music playing.");

    } catch (error) {

        musicStarted = false;

        console.error(
            "Background music error:",
            error
        );

    }

}


// =========================================
// 06. STOP BACKGROUND MUSIC
// =========================================

function stopBackgroundMusic() {

    if (audioFrame !== null) {

        cancelAnimationFrame(audioFrame);

        audioFrame = null;

    }

    backgroundMusic.pause();

    backgroundMusic.volume = 0;

    backgroundMusic.autoplay = false;

}


// =========================================
// 07. PLAY OLDER
// =========================================

async function playEndingAudio() {

    if (
        endingStarted ||
        leavingPage
    ) return;

    endingStarted = true;

    stopBackgroundMusic();

    endingAudio.volume = 0;

    try {

        await endingAudio.play();

        if (leavingPage) {

            endingAudio.pause();

            return;

        }

        fadeIn(
            endingAudio,
            ENDING_VOLUME,
            ENDING_FADE_DURATION
        );

        console.log("Older is playing.");

    } catch (error) {

        endingStarted = false;

        console.error(
            "Older audio error:",
            error
        );

    }

}


// =========================================
// 08. FINAL MESSAGE COMPLETED
// =========================================

function startFinalAudio() {

    if (endingReady) return;

    endingReady = true;

    playEndingAudio();

}


// Wait for the final sentence to finish

finalSentence.addEventListener(
    "animationstart",
    event => {

        if (
            event.animationName ===
            "final-words-reveal"
        ) {

            startFinalAudio();

        }

    }
);


// =========================================
// 09. AUDIO ERROR DETECTION
// =========================================

backgroundMusic.addEventListener("error", () => {

    console.error(
        "Cannot load background music:",
        backgroundMusic.currentSrc,
        backgroundMusic.error
    );

});

endingAudio.addEventListener("error", () => {

    console.error(
        "Cannot load Older:",
        endingAudio.currentSrc,
        endingAudio.error
    );

});


// =========================================
// 10. AUTOMATIC PLAYBACK
// =========================================

if (
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    startFinalAudio();

} else {

    playMusic();

}


// Retry if autoplay is blocked

document.addEventListener("click", () => {

    if (endingReady) {

        playEndingAudio();

    } else {

        playMusic();

    }

});


// =========================================
// 11. CLEANUP
// =========================================

window.addEventListener("pagehide", () => {

    leavingPage = true;

    backgroundMusic.pause();

    endingAudio.pause();

    if (audioFrame !== null) {

        cancelAnimationFrame(audioFrame);

    }

    if (olderFadeFrame !== null) {

        cancelAnimationFrame(olderFadeFrame);

    }

});


window.addEventListener("pageshow", event => {

    if (event.persisted) {

        window.location.reload();

    }

});

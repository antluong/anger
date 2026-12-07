/* SELECT ELEMENTS */

const typingText = document.getElementById("typing-text");
const enterButton = document.getElementById("enter-button");
const typingSound = document.getElementById("typing-sound");
const backgroundMusic = document.getElementById("background-music");
const startPrompt = document.getElementById("start-prompt");


/* AUDIO SETTINGS */

typingSound.volume = 0.2;
backgroundMusic.volume = 0.08;


/* DIARY CONTENT */

const message = `There are pains we carry.

Cycles we unknowingly repeat.

Losses we never learned to understand.

Journeys that begin and end, leaving pieces of ourselves behind.

Every experience becomes a fragment of who we are.

Some memories are ours.
Some began long before us.

We do not always get to choose what happens to us,
what we inherit,
or what we are taught to become.`;


/* TIMING SETTINGS */

const typingSpeed = 130;
const periodDelay = 1400;
const lineDelay = 800;
const startDelay = 1500;

let index = 0;
let started = false;
let starting = false;
let finished = false;
let leaving = false;

typingText.textContent = "";


/* CREATE AUDIO TIMELINE */

const timeline = [];

let currentTime = startDelay;

for (const character of message) {

    timeline.push(currentTime);

    if (character === ".") {

        currentTime += periodDelay;

    } else if (character === "\n") {

        currentTime += lineDelay;

    } else {

        currentTime += typingSpeed;

    }

}


/* FINISH TYPING */

function finishTyping() {

    if (finished) return;

    finished = true;

    typingText.textContent = message;

    typingText.classList.remove("typing");

    setTimeout(function () {

        enterButton.hidden = false;

    }, 2000);

}


/* SYNCHRONIZE TEXT WITH AUDIO */

function syncTyping() {

    if (finished) return;

    const audioTime = typingSound.currentTime * 1000;

    while (
        index < message.length &&
        audioTime >= timeline[index]
    ) {

        typingText.textContent += message[index];

        index++;

    }

    if (index < message.length) {

        requestAnimationFrame(syncTyping);

    } else {

        finishTyping();

    }

}


/* FINISH IF AUDIO ENDS EARLY */

typingSound.addEventListener("ended", finishTyping);

typingSound.addEventListener("error", function () {

    if (started) {

        finishTyping();

    }

});


/* SILENT MODE */

function silentTyping() {

    const beginning = performance.now();

    function update() {

        if (finished) return;

        const elapsed = performance.now() - beginning;

        while (
            index < message.length &&
            elapsed >= timeline[index]
        ) {

            typingText.textContent += message[index];

            index++;

        }

        if (index < message.length) {

            requestAnimationFrame(update);

        } else {

            finishTyping();

        }

    }

    requestAnimationFrame(update);

}


/* START EXPERIENCE */

async function startExperience(fromClick = false) {

    if (started || starting) return;

    starting = true;

    startPrompt.hidden = true;

    // Reset both audio files

    typingSound.currentTime = 0;
    backgroundMusic.currentTime = 0;


    // Attempt to play both sounds together

    const results = await Promise.allSettled([

        typingSound.play(),

        backgroundMusic.play()

    ]);

    starting = false;


    // If typing sound plays successfully

    if (results[0].status === "fulfilled") {

        started = true;

        typingText.classList.add("typing");

        requestAnimationFrame(syncTyping);

    } else {

        // Stop background music if typing fails

        backgroundMusic.pause();

        if (
            !fromClick &&
            results[0].reason?.name === "NotAllowedError"
        ) {

            // Autoplay blocked — show prompt

            startPrompt.hidden = false;

        } else {

            // Audio unavailable — continue silently

            console.warn("Typing audio failed:", results[0].reason);

            started = true;

            typingText.classList.add("typing");

            silentTyping();

        }

    }

}


/* START AFTER USER INTERACTION */

startPrompt.addEventListener("click", function () {

    startExperience(true);

});


/* AUTOMATIC START */

if (
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    typingText.textContent = message;

    enterButton.hidden = false;

} else {

    startExperience();

}


/* TRANSITION TO PAGE 1 */

enterButton.addEventListener("click", function (event) {

    event.preventDefault();

    if (leaving) return;

    leaving = true;


    // Respect reduced motion

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        window.location.href = enterButton.href;

        return;

    }


    // Fade out the screen

    document.body.classList.add("leaving");


    // Fade out background music

    const fadeAudio = setInterval(function () {

        backgroundMusic.volume = Math.max(

            0,
            backgroundMusic.volume - 0.005

        );

        if (backgroundMusic.volume === 0) {

            clearInterval(fadeAudio);

            backgroundMusic.pause();

        }

    }, 100);


    // Move to Page 1

    setTimeout(function () {

        clearInterval(fadeAudio);

        typingSound.pause();
        backgroundMusic.pause();

        window.location.href = enterButton.href;

    }, 2000);

});

/* SKIP INTRO */

const skipButton = document.getElementById("skip-button");

skipButton.addEventListener("click", function (event) {

    event.preventDefault();

    // Reuse the existing page transition

    enterButton.click();

});
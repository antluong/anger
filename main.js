/* SELECT ELEMENTS */

const typingText = document.getElementById("typing-text");
const enterButton = document.getElementById("enter-button");
const typingSound = document.getElementById("typing-sound");

typingSound.volume = 0.2;

const backgroundMusic = document.getElementById("background-music");

backgroundMusic.volume = 0.08;

backgroundMusic.play().catch(() => {

    document.addEventListener("click", function () {

        backgroundMusic.play().catch(() => {});

    }, { once: true });

});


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

typingText.textContent = "";


/* CREATE AUDIO TIMELINE */

const timeline = [];

let currentTime = startDelay;

for (const character of message) {

    // Save the exact time of each character

    timeline.push(currentTime);


    // Calculate the next character's time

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

    typingText.textContent = message;

    typingText.classList.remove("typing");

    setTimeout(function () {

        enterButton.hidden = false;

    }, 2000);

}


/* SYNCHRONIZE TEXT WITH AUDIO */

function syncTyping() {

    // Get the actual audio playback time

    const audioTime = typingSound.currentTime * 1000;


    // Reveal characters according to the timeline

    while (
        index < message.length &&
        audioTime >= timeline[index]
    ) {

        typingText.textContent += message[index];

        index++;

    }


    // Continue checking the audio time

    if (index < message.length) {

        requestAnimationFrame(syncTyping);

    } else {

        finishTyping();

    }

}


/* SILENT MODE */

function silentTyping() {

    const beginning = performance.now();

    function update() {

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

typingText.classList.add("typing");


if (
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    typingText.textContent = message;

    typingText.classList.remove("typing");

    enterButton.hidden = false;

} else {

    typingSound.play().then(function () {

        // Start synchronized typing

        requestAnimationFrame(syncTyping);

    }).catch(function () {

        // Continue silently if autoplay is blocked

        silentTyping();

    });

}

/* TRANSITION TO PAGE 1 */

enterButton.addEventListener("click", function (event) {

    event.preventDefault();

    // Fade out the screen

    document.body.classList.add("leaving");

    // Gradually fade out background music

    const fadeAudio = setInterval(function () {

        backgroundMusic.volume = Math.max(
            0, backgroundMusic.volume - 0.005
        );

        if (backgroundMusic.volume === 0) {

            clearInterval(fadeAudio);

            backgroundMusic.pause();

        }

    }, 100);


    // Move to Page 1 after 2 seconds

    setTimeout(function () {

        window.location.href = enterButton.href;

    }, 2000);

});
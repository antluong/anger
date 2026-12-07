console.log("PAGE 3 — JavaScript loaded successfully");
// =========================================
// WHAT HURT YOU, HURT ME
// PAGE 3 — THE TRANSFORMATION
// FINAL VERSION
// =========================================


// =========================================
// 01. SELECT HTML ELEMENTS
// =========================================

const typingText =
    document.getElementById("typing-text");


const finalMessage =
    document.getElementById("final-message");


const finalLineOne =
    document.getElementById("final-line-one");


const finalLineTwo =
    document.getElementById("final-line-two");


const goldenThread =
    document.getElementById("golden-thread");


const typingSound =
    document.getElementById("typing-sound");


const backgroundMusic =
    document.getElementById("background-music");


const startPrompt =
    document.getElementById("start-prompt");


const reduced = window.matchMedia(

    "(prefers-reduced-motion: reduce)"

);


// =========================================
// 02. AUDIO SETTINGS
// =========================================

const TYPING_VOLUME = 0.12;

const MUSIC_VOLUME = 0.08;


typingSound.volume = TYPING_VOLUME;

backgroundMusic.volume = MUSIC_VOLUME;


// =========================================
// 03. DIARY CONTENT
// =========================================

const message = `For a long time,
I thought the anger belonged to me.

I carried pain that I did not understand.
I became afraid of the very things I learned to repeat.

Now I see that you were once a child, too.
You carried wounds that existed before me.

Understanding your pain does not erase mine.
But I no longer want pain to decide who I become.`;


// Final reflection

const closingLineOne =
    "What hurt you, hurt me.";


const closingLineTwo =
    "But I can choose not to pass that pain forward.";


// =========================================
// 04. TIMING SETTINGS
// =========================================

// Main typing speed

const TYPING_SPEED = 75;


// Pause after each sentence

const PERIOD_DELAY = 1400;


// Pause after each line break

const LINE_DELAY = 800;


// Initial pause

const START_DELAY = 1500;


// Final lines appear more slowly

const FINAL_TYPING_SPEED = 110;


// Pause before the artwork title

const FINAL_MESSAGE_DELAY = 2000;


// Pause between the two final sentences

const FINAL_LINE_DELAY = 2000;


// Pause before revealing the golden thread

const GOLDEN_THREAD_DELAY = 1500;


// =========================================
// 05. EXPERIENCE STATES
// =========================================

let started = false;

let starting = false;

let finished = false;

let stopped = false;

let typingFrame = null;


const pendingTimers = new Set();


// =========================================
// 06. INITIALIZE TEXT
// =========================================

typingText.textContent = "";

finalLineOne.textContent = "";

finalLineTwo.textContent = "";


// =========================================
// 07. HELPER — CONTROLLED DELAY
// =========================================

function wait(duration) {

    return new Promise(resolve => {

        const timer = setTimeout(() => {

            pendingTimers.delete(timer);

            resolve();

        }, duration);


        pendingTimers.add(timer);

    });

}


// =========================================
// 08. SAFE AUDIO PLAYBACK
// =========================================

async function safePlay(audio) {

    try {

        await audio.play();

        return true;

    } catch (error) {

        console.warn(

            "Audio unavailable:",

            audio.id,

            error

        );

        return false;

    }

}


// =========================================
// 09. CREATE TYPING TIMELINE
// =========================================

function createTimeline(

    text,

    speed,

    initialDelay = 0

) {

    const timeline = [];

    let currentTime = initialDelay;


    for (const character of text) {

        timeline.push(currentTime);


        if (character === ".") {

            currentTime += PERIOD_DELAY;

        } else if (character === "\n") {

            currentTime += LINE_DELAY;

        } else {

            currentTime += speed;

        }

    }


    return timeline;

}


// =========================================
// 10. TYPEWRITER ANIMATION
// =========================================

// Uses animation time rather than audio time.
// This prevents an audio file ending early
// from interrupting the written reflection.

function typeText(

    element,

    text,

    speed,

    initialDelay = 0

) {

    return new Promise(resolve => {


        const timeline = createTimeline(

            text,

            speed,

            initialDelay

        );


        let index = 0;

        const beginning = performance.now();


        element.textContent = "";

        element.classList.add("typing");


        function update(timestamp) {

            if (stopped) {

                element.classList.remove("typing");

                resolve();

                return;

            }


            const elapsed = (

                element === typingText &&
                !typingSound.paused &&
                !typingSound.ended

            ) ? typingSound.currentTime * 1000

                : timestamp - beginning;
            // Reveal characters gradually.

            while (

                index < text.length &&

                elapsed >= timeline[index]

            ) {

                element.textContent += text[index];

                index++;

            }


            if (index < text.length) {

                typingFrame =

                    requestAnimationFrame(update);

            } else {

                typingFrame = null;

                element.classList.remove("typing");

                resolve();

            }

        }


        typingFrame =

            requestAnimationFrame(update);

    });

}


// =========================================
// 11. FINAL GOLDEN THREAD
// =========================================

function revealGoldenThread() {

    if (stopped) return;


    goldenThread.classList.add("show");


    finalMessage.classList.add("complete");

}


// =========================================
// 12. COMPLETE EXPERIENCE
// =========================================

async function runExperience() {

    if (stopped || finished) return;


    // STAGE 01:
    // Type the main diary.

    await typeText(

        typingText,

        message,

        TYPING_SPEED,

        START_DELAY

    );


    if (stopped) return;


    // Pause before the final reflection.

    typingSound.pause();


    await wait(FINAL_MESSAGE_DELAY);


    if (stopped) return;


    // STAGE 02:
    // Reveal the final message container.

    finalMessage.classList.add("visible");


    // STAGE 03:
    // Reveal the artwork title.

    await typeText(

        finalLineOne,

        closingLineOne,

        FINAL_TYPING_SPEED

    );


    if (stopped) return;


    await wait(FINAL_LINE_DELAY);


    if (stopped) return;


    // STAGE 04:
    // Reveal the final statement.

    await typeText(

        finalLineTwo,

        closingLineTwo,

        FINAL_TYPING_SPEED

    );


    if (stopped) return;


    // STAGE 05:
    // Silence the typing sound.

    typingSound.pause();


    await wait(GOLDEN_THREAD_DELAY);


    if (stopped) return;


    // STAGE 06:
    // Draw the continuous golden thread.

    revealGoldenThread();


    finished = true;


    // Background music continues.
    // All text remains on the screen.
    // There is no automatic redirect.

}


// =========================================
// 13. START EXPERIENCE
// =========================================

async function startExperience(fromClick = false) {

    if (started || starting || finished || stopped) return;

    starting = true;

    startPrompt.hidden = true;

    // Reset audio before starting.

    typingSound.currentTime = 0;
    backgroundMusic.currentTime = 0;

    try {

        // Wait until typing audio starts.

        await typingSound.play();

        if (stopped) {

            typingSound.pause();
            return;

        }

        // Start background music.

        safePlay(backgroundMusic);

        // Start text only after typing audio begins.

        started = true;

        runExperience();

    } catch (error) {

        if (!fromClick && error.name === "NotAllowedError") {

            // Wait for the viewer's interaction.

            startPrompt.hidden = false;

        } else {

            // Allow silent reading if audio is unavailable.

            console.warn("Typing audio:", error);

            started = true;

            runExperience();

        }

    } finally {

        starting = false;

    }

}

// =========================================
// 14. START AFTER USER INTERACTION
// =========================================

startPrompt.addEventListener(

    "click",

    () => {

        startExperience(true);

    }

);


// =========================================
// 15. REDUCED MOTION EXPERIENCE
// =========================================

function showCompleteReflection() {

    typingText.textContent = message;


    finalLineOne.textContent = closingLineOne;

    finalLineTwo.textContent = closingLineTwo;


    finalMessage.classList.add(

        "visible",

        "complete"

    );


    goldenThread.classList.add("show");


    startPrompt.hidden = true;


    started = true;

    finished = true;

}


// =========================================
// 16. STOP AUDIO WHEN LEAVING
// =========================================

window.addEventListener("pagehide", () => {

    stopped = true;


    typingSound.pause();

    backgroundMusic.pause();


    if (typingFrame !== null) {

        cancelAnimationFrame(typingFrame);

        typingFrame = null;

    }


    pendingTimers.forEach(timer => {

        clearTimeout(timer);

    });


    pendingTimers.clear();

});


// Reload if restored from the browser's cache.

window.addEventListener("pageshow", event => {

    if (event.persisted) {

        window.location.reload();

    }

});

// =========================================
// 17. AUTOMATIC START
// =========================================

if (reduced.matches) {

    showCompleteReflection();

} else {

    startExperience();

}

// =========================================
// 13. START EXPERIENCE
// =========================================

function startExperience() {

    if (started || finished || stopped) return;

    started = true;

    startPrompt.hidden = true;

    // Start the typing animation immediately.

    runExperience();

    // Play audio independently.

    typingSound.play().catch(error => {

        console.warn("Typing audio:", error);

    });

    backgroundMusic.play().catch(error => {

        console.warn("Background music:", error);

    });

}


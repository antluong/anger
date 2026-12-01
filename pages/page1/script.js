/* SELECT ELEMENTS */

const eyeButton = document.getElementById("eye-button");
const eyeScene = document.getElementById("eye-scene");
const backgroundAudio = document.getElementById("background-audio");


/* BACKGROUND MUSIC */

backgroundAudio.volume = 0.25;

// Try to play music when the page opens

backgroundAudio.play().catch(function () {

    // Play music after the first user interaction

    document.addEventListener("click", function () {

        backgroundAudio.play().catch(console.error);

    }, { once: true });

});


/* CLICK THE EYE */

eyeButton.addEventListener("click", function () {

    // Prevent multiple clicks
    eyeButton.disabled = true;

    // Play background music
    backgroundAudio.play().catch(function (error) {
        console.log("Audio could not play:", error);
    });

    // Start zoom animation
    eyeScene.classList.add("entering");

    // Respect reduced motion preferences
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Move to the next page
    setTimeout(function () {

        window.location.href = "../page2/index.html";

    }, reducedMotion ? 0 : 6000);

});

/* ~~~~~~~~~~~~~~~~~ ANIMATED QUESTIONS ~~~~~~~~~~~~~~~~~ */


/* SELECT QUESTION TEXT */

const questionText = document.getElementById("question-text");


/* QUESTION CONTENT */

const questions = [

    "Look closely.",
    
    "What lies behind the eye?",

    "Whose pain do you see?",

    

];


/* DISPLAY TIME FOR EACH QUESTION */

const questionDuration = [

    3000,

    4000,

    6000

];


/* ANIMATION SETTINGS */

let questionIndex = 0;

const fadeDuration = 1500;


/* SHOW EACH QUESTION */

function showQuestion() {

    // Stop changing questions when entering the eye

    if (eyeScene.classList.contains("entering")) {

        return;

    }


    // Display the current question

    questionText.textContent = questions[questionIndex];


    // Fade in

    questionText.classList.remove("fade-out");
    questionText.classList.add("visible");


    // Keep the last question visible

    if (questionIndex === questions.length - 1) {

        return;

    }


    // Wait before fading out

    setTimeout(function () {

        questionText.classList.remove("visible");
        questionText.classList.add("fade-out");


        // Wait until the fade-out finishes

        setTimeout(function () {

            questionIndex++;

            showQuestion();

        }, fadeDuration);

    }, questionDuration[questionIndex]);

}


/* START QUESTION ANIMATION */

setTimeout(showQuestion, 1000);
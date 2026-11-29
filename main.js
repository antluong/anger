/* SELECT ELEMENTS */

const eyeButton = document.getElementById("eye-button");
const eyeScene = document.getElementById("eye-scene");
const backgroundAudio = document.getElementById("background-audio");


/* BACKGROUND MUSIC */

backgroundAudio.volume = 0.25;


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

        window.location.href = "pages/page2/index.html";

    }, reducedMotion ? 0 : 5000);

});
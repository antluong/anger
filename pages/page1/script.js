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

        window.location.href = "pages/page2/index.html";

    }, reducedMotion ? 0 : 5000);

});
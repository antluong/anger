
// =========================================
// WHAT HURT YOU, HURT ME
// PAGE 2 — THE RED THREAD
// VERSION 3
// =========================================


// =========================================
// 01. GET HTML ELEMENTS
// =========================================

const journey = document.querySelector("#journey");

const rope = document.querySelector("#rope");

const scenes = [
    ...document.querySelectorAll(".scene")
];


const svg = document.querySelector("#threads");

const endingThreadsSvg =
    document.querySelector("#ending-threads");

const endingSceneElement =
    document.querySelector("#root");

const NS = "http://www.w3.org/2000/svg";

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// =========================================
// 02. MAIN SETTINGS
// =========================================

// Door animation

const DOOR_DURATION = 3000;

const DOOR_FADE_DURATION = 1000;


// Red thread opening animation

const INTRO_DURATION = 5000;


// Image reveal position

const REVEAL_X = 440;


// Scrolling speed

const SCROLL_SPEED = 0.22;


// Smooth thread movement

const THREAD_SMOOTHNESS = 0.025;


// SVG width of each memory

const SCENE_WIDTH = 1100;

// State variables

let introFinished = false;

let active = -1;

let currentThread = 0;

let targetThread = 0;

let currentScene = 0;

let paths = [];

let animationId = null;

let previousFrame = null;

let viewportWidth = window.innerWidth;
let viewportHeight = journey.clientHeight;

function updateThreadCoordinateMapping() {
    const width = journey.clientWidth || window.innerWidth;
    const height = journey.clientHeight || window.innerHeight;
    if (!width || !height) return;

    const portraitAspect = width / height < SCENE_WIDTH / 800;

    if (portraitAspect) {
        const viewHeight = height * SCENE_WIDTH / width;
        const viewTop = 400 - viewHeight / 2;
        const scale = width / SCENE_WIDTH;

        svg.setAttribute(
            "viewBox",
            `0 ${viewTop} 8800 ${viewHeight}`
        );
        endingThreadsSvg.setAttribute(
            "viewBox",
            `0 ${viewTop} 1100 ${viewHeight}`
        );

        endingSceneElement.style.setProperty(
            "--cycle-choice-y",
            `${height / 2 + (180 - 400) * scale}px`
        );
        endingSceneElement.style.setProperty(
            "--breaking-choice-y",
            `${height / 2 + (465 - 400) * scale}px`
        );
    } else {
        svg.setAttribute("viewBox", "0 0 8800 800");
        endingThreadsSvg.setAttribute("viewBox", "0 0 1100 800");
        endingSceneElement.style.removeProperty("--cycle-choice-y");
        endingSceneElement.style.removeProperty("--breaking-choice-y");
    }
}



// =========================================
// 03. ORGANIC RED THREAD SHAPES
// flatter, more horizontal wrapping
// =========================================

const shapes = [

    // 01 — PARENTS
    // giống layout mày vừa chụp:
    // dây đi ngang, quấn giữa hình, có vòng ở dưới

    `
    M 0 400
    C 90 330, 150 340, 220 390
    C 280 430, 350 410, 420 395

    C 500 300, 650 250, 800 280
    C 930 305, 980 330, 1000 360

    C 1020 410, 960 445, 860 435
    C 740 420, 620 395, 500 375
    C 390 355, 310 345, 255 365

    C 210 382, 205 415, 245 430
    C 320 455, 460 445, 620 430
    C 760 417, 900 405, 980 410
    C 1040 414, 1065 435, 1035 455

    C 985 490, 885 500, 755 480
    C 640 462, 520 435, 410 415
    C 315 398, 240 400, 205 435

    C 160 485, 170 560, 250 595
    C 360 640, 520 628, 640 590
    C 725 562, 780 545, 795 570
    C 812 597, 765 632, 685 652
    C 585 675, 465 660, 435 610

    C 410 570, 445 525, 525 520
    C 620 514, 705 540, 760 580
    C 805 612, 815 648, 785 672

    C 760 695, 700 708, 625 705
    C 535 702, 450 677, 418 630

    C 380 575, 395 505, 465 470
    C 555 425, 710 445, 815 470
    C 930 497, 1000 500, 1100 400
    `,

    // 02 — VIOLENCE
    // dây quấn chặt hơn, vẫn ngang là chính

    `
    M 0 400
    C 90 355, 170 360, 245 405
    C 320 448, 395 432, 445 395

    C 500 315, 625 285, 740 305
    C 850 324, 930 360, 955 405

    C 975 448, 930 478, 845 470
    C 740 460, 620 432, 525 405
    C 420 375, 330 365, 270 385

    C 225 400, 215 430, 245 450
    C 315 498, 455 500, 600 468
    C 740 438, 850 412, 915 420
    C 980 428, 1010 455, 980 485

    C 940 528, 845 548, 725 535
    C 590 520, 465 485, 365 445
    C 300 420, 250 418, 220 450

    C 185 490, 188 560, 245 605
    C 315 660, 430 675, 530 650
    C 620 628, 680 588, 700 540
    C 718 495, 750 470, 805 485
    C 860 500, 890 545, 870 592
    C 850 640, 790 675, 700 690
    C 585 710, 460 690, 390 638

    C 330 593, 325 520, 390 470
    C 470 408, 640 420, 765 455
    C 900 492, 1005 488, 1100 400
    `,

    // 03 — FRIENDS
    // chồng chéo hơn nhưng vẫn đọc được

    `
    M 0 400
    C 100 350, 180 350, 255 390
    C 340 435, 405 430, 455 390

    C 520 305, 645 260, 770 290
    C 885 318, 955 360, 980 410

    C 1002 452, 955 485, 860 472
    C 760 458, 655 430, 560 398
    C 455 365, 350 350, 285 372

    C 238 388, 228 425, 270 442
    C 355 476, 500 470, 650 445
    C 810 420, 928 410, 990 430
    C 1030 442, 1042 468, 1015 490

    C 965 530, 875 545, 760 530
    C 640 514, 530 480, 425 438
    C 340 404, 275 408, 240 450

    C 205 492, 215 548, 275 585
    C 355 635, 468 648, 570 628
    C 650 612, 720 585, 750 550
    C 778 516, 810 500, 855 516
    C 900 532, 918 570, 900 608
    C 875 660, 810 690, 720 698
    C 615 707, 498 682, 430 635

    C 370 592, 372 522, 435 477
    C 510 422, 655 430, 770 452
    C 910 478, 1012 485, 1100 400
    `,

    // 04 — NETWORK
    // nhiều vòng hơn một chút, hơi rối ở giữa

    `
    M 0 400
    C 100 348, 185 352, 260 392
    C 340 435, 410 432, 465 392

    C 535 300, 665 252, 790 282
    C 905 310, 980 356, 1005 408

    C 1025 452, 980 484, 888 474
    C 785 462, 675 430, 575 395
    C 470 358, 360 348, 290 372

    C 245 386, 238 420, 270 442
    C 350 495, 515 495, 680 462
    C 835 432, 945 415, 1002 432
    C 1032 442, 1045 468, 1020 490

    C 975 530, 892 545, 790 534
    C 690 523, 590 500, 505 468
    C 420 436, 340 415, 285 430

    C 245 442, 225 468, 235 502
    C 252 558, 320 602, 430 625
    C 548 650, 680 632, 760 592
    C 815 565, 850 558, 870 585
    C 892 618, 870 658, 815 682
    C 740 715, 620 712, 518 685
    C 420 658, 345 610, 322 555

    C 300 505, 330 472, 392 468
    C 468 463, 560 492, 635 530
    C 705 565, 780 595, 860 585
    C 945 575, 1015 518, 1100 400
    `,

    // 05 — FALL
    // rối hơn, có cụm vòng dưới mạnh hơn

    `
    M 0 400
    C 100 345, 185 350, 265 392
    C 350 438, 420 435, 475 390

    C 550 300, 690 248, 822 280
    C 938 308, 1010 360, 1030 418

    C 1045 458, 1000 490, 915 480
    C 810 468, 700 435, 595 398
    C 490 362, 372 348, 300 372

    C 248 390, 240 426, 280 446
    C 372 494, 530 492, 705 458
    C 850 430, 952 420, 1010 440
    C 1040 450, 1055 476, 1028 498

    C 982 535, 895 548, 788 535
    C 665 520, 555 490, 450 448
    C 365 414, 292 412, 258 448

    C 222 485, 225 548, 285 595
    C 365 658, 505 675, 628 650
    C 720 632, 795 600, 832 558
    C 865 520, 905 505, 955 520
    C 1010 536, 1025 585, 1000 628
    C 965 688, 885 720, 775 720
    C 650 720, 530 682, 455 622

    C 392 572, 392 512, 450 475
    C 522 428, 645 442, 770 468
    C 910 497, 1018 495, 1100 400
    `,

    // 06 — COUPLE
    // phần rối nhất nhưng vẫn theo ngôn ngữ giống screenshot

    `
    M 0 400
    C 105 340, 190 350, 275 395
    C 360 442, 438 438, 495 392

    C 560 298, 710 242, 855 274
    C 975 300, 1048 356, 1065 418

    C 1080 460, 1035 495, 948 485
    C 830 472, 705 436, 585 398
    C 470 361, 350 348, 285 375

    C 240 392, 235 430, 280 448
    C 372 485, 555 486, 740 452
    C 900 422, 1008 418, 1055 442
    C 1082 455, 1090 485, 1058 505

    C 1005 538, 915 550, 795 538
    C 675 525, 560 500, 450 462
    C 355 430, 285 430, 248 468

    C 210 508, 220 575, 288 622
    C 380 685, 520 704, 650 680
    C 748 662, 830 625, 878 578
    C 920 538, 968 520, 1015 540
    C 1055 558, 1070 600, 1050 640
    C 1018 700, 928 735, 805 738
    C 670 742, 535 700, 448 632

    C 372 572, 372 505, 442 468
    C 535 420, 692 448, 825 485
    C 925 512, 995 518, 1100 400
    `,

    // 07 — RECOGNIZE
    // The thread becomes less tangled.
    // Pain begins to turn into awareness.

    `
M 0 400

C 100 355, 170 350, 245 390
C 320 430, 390 425, 460 380

C 530 300, 650 280, 760 315
C 870 350, 920 400, 885 445

C 845 495, 750 505, 635 475
C 520 445, 415 385, 335 410

C 265 435, 280 505, 365 550
C 460 600, 570 605, 670 560

C 765 515, 835 450, 900 445
C 965 440, 1030 430, 1100 400
`,
   // 08 — BEFORE YOU
// The original thread reaches the mother's heart.
// Two possible paths begin from this point.

`
M 0 400

C 90 400, 150 445, 220 395

C 285 350, 330 325, 390 340
`
]


// =========================================
// 04. HELPER FUNCTIONS
// =========================================

function clamp(value, min, max) {

    return Math.max(
        min,
        Math.min(max, value)
    );

}


// Smooth acceleration and deceleration

function easeInOut(value) {

    return value * value * (3 - 2 * value);

}


// =========================================
// 06. FIND THE IMAGE REVEAL POINT
// =========================================

// Instead of revealing an image using
// a fixed percentage of the thread,
// find the first point where the thread
// actually reaches x = 440.

function findRevealPoint(path, length) {

    const steps = 250;

    // Shorter reveal distance for the final memory.

    const endPoint = path.getPointAtLength(length);

    const revealX = Math.min(
        REVEAL_X,
        endPoint.x * 0.7
    );

    for (let i = 0; i <= steps; i++) {

        const distance = length * i / steps;

        const point = path.getPointAtLength(distance);

        if (point.x >= revealX) {

            return distance / length;

        }

    }

    return 0.35;

}


// =========================================
// 07. CREATE THE CONTINUOUS THREAD
// =========================================


// =========================================
// ONE CONTINUOUS RED THREAD
// =========================================

let continuousThread = null;

let lastDrawPosition = -1;


// =========================================
// CREATE THREAD
// =========================================

function createThread() {

    rope.innerHTML = "";

    paths = [];

    lastDrawPosition = -1;


    // Measure the eight scene shapes.

    shapes.forEach((shape, index) => {

        const measure =
            document.createElementNS(NS, "path");


        measure.setAttribute("d", shape);

        measure.style.visibility = "hidden";

        rope.appendChild(measure);


        const length =
            measure.getTotalLength();


        // Keep the original image reveal point.

        const revealPoint =

            findRevealPoint(measure, length);


        // Sample the curves at small intervals.
        // This keeps the original shape visually smooth.

        const samplingDivisor =
            window.matchMedia("(pointer: coarse)").matches
                ? 8
                : 4;

        const steps = Math.max(
            1,
            Math.ceil(length / samplingDivisor)
        );


        const points = [];

        const commands = [];


        for (let i = 0; i <= steps; i++) {

            const point =
                measure.getPointAtLength(

                    length * i / steps

                );


            const x =

                point.x +

                index * SCENE_WIDTH;


            const y = point.y;


            points.push({ x, y });


            if (i > 0) {

                commands.push(

                    `L ${x.toFixed(2)} ${y.toFixed(2)}`

                );

            }

        }


        paths.push({

            length,

            revealPoint,

            points,

            commands,

            steps,

            fullCommands: commands.join(" ")

        });


        // Remove the temporary measuring path.

        measure.remove();

    });


    // Create only ONE visible SVG path.

    continuousThread =

        document.createElementNS(NS, "path");


    continuousThread.setAttribute(

        "id",

        "continuous-thread"

    );


    continuousThread.setAttribute(

        "class",

        "strand"

    );


    continuousThread.setAttribute(

        "fill",

        "none"

    );


    continuousThread.style.stroke = "url(#ink)";


    // Do not use SVG dash animation.
    // The visible path itself grows continuously.

    continuousThread.style.strokeDasharray = "none";

    continuousThread.style.strokeDashoffset = "0";

    continuousThread.style.visibility = "hidden";


    rope.appendChild(continuousThread);

}


// =========================================
// DRAW ONE CONTINUOUS THREAD
// =========================================

function drawAllThreads(position) {

    if (!continuousThread) return;


    const progress = clamp(

        position,

        0,

        paths.length

    );


    // Avoid unnecessary drawing.

    const meaningfulProgress =
        Math.round(progress * 2000) / 2000;

    if (meaningfulProgress === lastDrawPosition) return;

    lastDrawPosition = meaningfulProgress;


    // Start with an invisible thread.

    if (progress <= 0) {

        continuousThread.style.visibility =
            "hidden";

        return;

    }


    continuousThread.style.visibility =
        "visible";


    // One starting point for all memories.

    let d = "M 0 400";


    for (let index = 0; index < paths.length; index++) {

        const path = paths[index];


        const amount = clamp(

            progress - index,

            0,

            1

        );


        // Do not draw future memories.

        if (amount <= 0) break;


        // Keep all completed memories connected.

        if (amount >= 1) {

            d += " " + path.fullCommands;

            continue;

        }


        // Draw only the visible part
        // of the current memory.

        const exactStep =

            amount * path.steps;


        const completedSteps =

            Math.floor(exactStep);


        if (completedSteps > 0) {

            d += " " +

                path.commands

                    .slice(0, completedSteps)

                    .join(" ");

        }


        // Smoothly interpolate the moving endpoint.

        const fraction =

            exactStep - completedSteps;


        const a =

            path.points[completedSteps];


        const b =

            path.points[completedSteps + 1] || a;


        const x =

            a.x + (b.x - a.x) * fraction;


        const y =

            a.y + (b.y - a.y) * fraction;


        d +=

            ` L ${x.toFixed(2)} ${y.toFixed(2)}`;


        // Only one unfinished segment is visible.

        break;

    }


    // Update the single continuous path.

    continuousThread.setAttribute("d", d);

}


// =========================================
// SHOW AND HIDE MEMORIES
// =========================================

function showScene(index) {

    if (active === index) return;

    active = index;
    document.body.classList.toggle(
        "final-scene-active",
        index === scenes.length - 1
    );

    scenes.forEach((scene, i) => {

        scene.classList.toggle(
            "active",
            i === index
        );

    });

    // Update audio for the active memory.

    updateJourneyAudio(index);

}
// =========================================
// 10. OPENING ANIMATION
// =========================================

// First:
// Black screen.
//
// Second:
// The red thread appears from the left.
//
// Third:
// Parents.webp slowly fades into view.
//
// Fourth:
// The thread wraps around the first memory.
//
// Fifth:
// The viewer can continue scrolling.

function startIntro() {

    showScene(-1);

    journey.scrollLeft = 0;

    journey.style.overflowX = "hidden";



    let startTime = null;


    function animateIntro(timestamp) {

        if (startTime === null) {

            startTime = timestamp;

        }


        const elapsed =
            timestamp - startTime;


        const progress = clamp(

            elapsed / INTRO_DURATION,

            0,

            1

        );


        const eased = easeInOut(progress);


        // Draw approximately 85% of
        // the first thread during the intro.

        currentThread = eased;


        drawAllThreads(currentThread);


        // Reveal parents.webp only when
        // the thread physically reaches it.

        if (

            currentThread >=
            paths[0].revealPoint

        ) {

            showScene(0);

        }


        if (progress < 1 && !reduced.matches) {

            requestAnimationFrame(animateIntro);

        } else {

            finishIntro();

        }

    }


    // Accessibility:
    // Skip animation for reduced motion.

    if (reduced.matches) {

        finishIntro();

    } else {

        requestAnimationFrame(animateIntro);

    }

}


// =========================================
// 11. FINISH OPENING ANIMATION
// =========================================

function finishIntro() {

    introFinished = true;

    currentThread = 1;

    targetThread = 1;

    drawAllThreads(currentThread);

    showScene(0);

    journey.style.overflowX = "auto";

    // Reveal the scroll instruction.

    document.body.classList.remove("door-active");

    updateScroll();

    startAnimationLoop();

}


// =========================================
// 12. SCROLL POSITION
// =========================================

function updateScroll() {

    if (!introFinished) return;


    const screenWidth =
        journey.clientWidth;


    if (!screenWidth) return;


    // Convert scrolling into scene units.
    //
    // 0 = parents
    // 1 = violence
    // 2 = friends
    // ...
    // 6 = thread

    const position =

        journey.scrollLeft / screenWidth;


    currentScene = clamp(

        Math.round(position),

        0,

        scenes.length - 1

    );


    // The thread travels slightly ahead
    // of the viewer.

    targetThread = clamp(

        position + 1,

        0,

        paths.length

    );


    const maxScroll =

        journey.scrollWidth -
        journey.clientWidth;


    const progress = maxScroll > 0

        ? clamp(
            journey.scrollLeft / maxScroll,
            0,
            1
        )

        : 0;


    // At the end, finish drawing the
    // entire golden thread.

    if (progress >= 0.995) {

        targetThread = paths.length;

    }
}


// =========================================
// 13. UPDATE ACTIVE MEMORY
// =========================================

function updateMemory() {

    // Stop changing memories after an ending is chosen.

    if (endingSelected) return;


    const scene = paths[currentScene];

    if (!scene) return;


    const localProgress =
        currentThread - currentScene;


    if (localProgress >= scene.revealPoint) {

        showScene(currentScene);

    } else {

        showScene(-1);

    }


    // Check whether the final branches can appear.

    updateEndingBranches();

}

// =========================================
// 14. SMOOTH ANIMATION LOOP
// =========================================

// The thread gradually catches up with
// the scroll position.
//
// This makes the movement softer instead
// of immediately jumping to a new position.

function startAnimationLoop() {

    if (animationId !== null) return;


    function animate(timestamp) {

        const delta = previousFrame === null

            ? 16.67

            : Math.min(
                timestamp - previousFrame,
                50
            );


        previousFrame = timestamp;


        if (reduced.matches) {

            currentThread = targetThread;

        } else {

            // Frame-rate independent smoothing

            const smoothing =

                1 - Math.pow(

                    1 - THREAD_SMOOTHNESS,

                    delta / 16.67

                );


            currentThread +=

                (targetThread - currentThread)

                * smoothing;


            // Stop tiny movements.

            if (Math.abs(targetThread - currentThread) < 0.001) {
                currentThread = targetThread;
            }

        }


        drawAllThreads(currentThread);
        updateMemory();

        if (Math.abs(targetThread - currentThread) > 0.0005) {
            animationId = requestAnimationFrame(animate);
        } else {
            currentThread = targetThread;
            drawAllThreads(currentThread);
            updateMemory();
            previousFrame = null;
            animationId = null;
        }

    }


    animationId =
        requestAnimationFrame(animate);

}


// =========================================
// 15. SCROLL EVENT
// =========================================

journey.addEventListener(

    "scroll",
    () => {
        updateScroll();
        if (introFinished) startAnimationLoop();
    },

    { passive: true }

);


// =========================================
// 16. MOUSE WHEEL
// =========================================

// Convert vertical mouse scrolling
// into horizontal movement.

journey.addEventListener("wheel", event => {

    if (event.ctrlKey) return;


    if (!introFinished) {

        event.preventDefault();

        return;

    }


    // Preserve natural horizontal scrolling
    // on trackpads.

    if (

        Math.abs(event.deltaX) >
        Math.abs(event.deltaY)

    ) {

        return;

    }


    event.preventDefault();


    const multiplier =

        event.deltaMode === 1

            ? 16

            : event.deltaMode === 2

                ? journey.clientWidth

                : 1;


    journey.scrollLeft +=

        event.deltaY *

        multiplier *

        SCROLL_SPEED;


}, {

    passive: false

});


// =========================================
// 17. SCENE NAVIGATION
// =========================================

function goToScene(index) {

    if (!introFinished) return;


    const target = clamp(

        index,

        0,

        scenes.length - 1

    );


    journey.scrollTo({

        left:

            target * journey.clientWidth,


        behavior:

            reduced.matches

                ? "auto"

                : "smooth"

    });

}



// =========================================
// 18. KEYBOARD NAVIGATION
// =========================================

journey.addEventListener("keydown", event => {

    if (!introFinished) return;

    if (event.target !== journey) return;


    switch (event.key) {

        case "ArrowRight":

            event.preventDefault();

            goToScene(currentScene + 1);

            break;


        case "ArrowLeft":

            event.preventDefault();

            goToScene(currentScene - 1);

            break;


        case "Home":

            event.preventDefault();

            goToScene(0);

            break;


        case "End":

            event.preventDefault();

            goToScene(scenes.length - 1);

            break;

    }

});


// =========================================
// 19. RESPONSIVE RESIZE
// =========================================

let viewportResizeFrame = null;

function handleViewportResize() {
    if (viewportResizeFrame !== null) return;

    viewportResizeFrame = requestAnimationFrame(() => {
        viewportResizeFrame = null;

        const nextViewportWidth =
            journey.clientWidth || window.innerWidth;
        const nextViewportHeight =
            journey.clientHeight || window.innerHeight;

        if (
            nextViewportWidth === viewportWidth &&
            nextViewportHeight === viewportHeight
        ) return;

        viewportWidth = nextViewportWidth;
        viewportHeight = nextViewportHeight;
        updateThreadCoordinateMapping();

        if (!introFinished) return;

        journey.scrollLeft = Math.min(
            currentScene * journey.clientWidth,
            journey.scrollWidth - journey.clientWidth
        );
        updateScroll();
        startAnimationLoop();
    });
}

window.addEventListener("resize", handleViewportResize);

if (window.visualViewport) {
    window.visualViewport.addEventListener(
        "resize",
        handleViewportResize
    );
}


reduced.addEventListener("change", () => {

    if (introFinished) {

        updateScroll();

    }

});



// =========================================
// 21. START THE EXPERIENCE
// =========================================


// =========================================
// DOOR OPENING AND AUDIO SYSTEM
// =========================================


// Door elements

const doorScene =
    document.getElementById("door-scene");

const memoryDoor =
    document.getElementById("door");

const openDoorButton =
    document.getElementById("open-door");


// =========================================
// AUDIO ELEMENTS
// =========================================

const backgroundMusic =
    document.getElementById("background-music");

const ambientAudio =
    document.getElementById("ambient-audio");

const doorAudio =
    document.getElementById("door-audio");

const argumentAudio =
    document.getElementById("argument-audio");

const heartbeatAudio =
    document.getElementById("heartbeat-audio");

const MUSIC_VOLUME = 0.08;
const AMBIENT_VOLUME = 0.05;
const DOOR_VOLUME = 0.4;
const ARGUMENT_VOLUME = 0.35;
const HEARTBEAT_VOLUME = 0.25;
const AUDIO_FADE_DURATION = 1500;

const soundEnabled = true;

let doorOpened = false;
let doorFinished = false;
let audioContext = null;
let audioRoutingReady = false;
let audioInitializationFailed = false;
let audioResumeWarningLogged = false;
const audioGains = new Map();
const audioSources = new Map();
const audioPlaybackErrors = new Set();

// One source and gain route per HTML audio element.
function initializeAudioRouting() {
    if (audioRoutingReady) return true;
    if (audioInitializationFailed) return false;

    const AudioContextClass =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioContextClass) {
        audioInitializationFailed = true;
        return false;
    }

    try {
        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        const tracks = [
            [backgroundMusic, "background"],
            [ambientAudio, "ambient"],
            [doorAudio, "door"],
            [argumentAudio, "argument"],
            [heartbeatAudio, "heartbeat"]
        ];

        tracks.forEach(([audio, name]) => {
            if (!audio || audioSources.has(audio)) return;

            const gain =
                audioContext.createGain();
            const source =
                audioContext.createMediaElementSource(audio);

            audioSources.set(audio, source);
            gain.gain.value = 0;
            audio.volume = 1;

            try {
                source.connect(gain);
                gain.connect(audioContext.destination);
                audioGains.set(audio, gain);
            } catch (error) {
                try {
                    source.disconnect();
                    gain.disconnect();
                    source.connect(audioContext.destination);
                } catch (fallbackError) {
                    console.warn(
                        "Direct audio routing fallback unavailable.",
                        fallbackError
                    );
                }

                throw error;
            }

        });

        audioRoutingReady = true;

        resumeAudioContext();

        return true;
    } catch (error) {
        audioInitializationFailed = true;
        console.warn("Web Audio initialization unavailable.", error);
        return false;
    }
}

function getGain(audio) {
    return audioGains.get(audio) || null;
}

function resumeAudioContext() {
    if (!audioContext || audioContext.state === "running") return;

    try {
        audioContext.resume().catch(error => {
            if (!audioResumeWarningLogged) {
                audioResumeWarningLogged = true;
                console.warn("AudioContext could not resume.", error);
            }
        });
    } catch (error) {
        if (!audioResumeWarningLogged) {
            audioResumeWarningLogged = true;
            console.warn("AudioContext could not resume.", error);
        }
    }
}

function logPlaybackError(audio, error) {
    if (error && error.name === "AbortError") return;

    if (!audioPlaybackErrors.has(audio.id)) {
        audioPlaybackErrors.add(audio.id);
        console.warn("Audio playback unavailable:", audio.id, error);
    }
}

function safePlay(audio) {
    if (!soundEnabled || !audio || !audio.paused) {
        return Promise.resolve();
    }

    try {
        return Promise.resolve(audio.play()).catch(error => {
            logPlaybackError(audio, error);
        });
    } catch (error) {
        logPlaybackError(audio, error);
        return Promise.resolve();
    }
}

function rampGain(audio, target, duration = AUDIO_FADE_DURATION) {
    if (!audio) return;

    const gain = getGain(audio);

    if (gain && audioContext) {
        const now = audioContext.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(
            Math.max(0, gain.gain.value),
            now
        );
        gain.gain.linearRampToValueAtTime(
            Math.max(0, Math.min(1, target)),
            now + (reduced.matches ? 0 : duration / 1000)
        );

        if (audio === argumentAudio || audio === heartbeatAudio) {
            audio.muted = target <= 0.001;
        }
    } else {
        audio.volume = target;
        if (audio === argumentAudio || audio === heartbeatAudio) {
            audio.muted = target <= 0.001;
        }
    }
}

function authorizeSilentTrack(audio) {
    rampGain(audio, 0, 0);

    if (getGain(audio)) {
        audio.muted = false;
        safePlay(audio);
        return;
    }

    audio.volume = 0;
    audio.muted = true;
    safePlay(audio).then(() => {
        audio.pause();
        audio.currentTime = 0;
    });
}

function stopAllAudio() {
    [backgroundMusic, ambientAudio, doorAudio, argumentAudio, heartbeatAudio]
        .forEach(audio => {
            if (!audio) return;
            rampGain(audio, 0, 0);
            audio.muted =
                audio === argumentAudio ||
                audio === heartbeatAudio;
            audio.pause();
        });
}

function fadeAudioMix(argumentTarget, heartbeatTarget) {
    if (!soundEnabled || !doorFinished) return;

    resumeAudioContext();
    rampGain(argumentAudio, argumentTarget);
    rampGain(heartbeatAudio, heartbeatTarget);

    if (argumentTarget > 0.001) {
        argumentAudio.muted = false;
        safePlay(argumentAudio);
    } else {
        argumentAudio.muted = true;
    }

    if (heartbeatTarget > 0.001) {
        heartbeatAudio.muted = false;
        safePlay(heartbeatAudio);
    } else {
        heartbeatAudio.muted = true;
    }
}

function updateJourneyAudio(index) {
    if (!soundEnabled || !doorFinished) return;

    let argumentTarget = 0;
    let heartbeatTarget = 0;

    switch (index) {
        case 0:
            argumentTarget = ARGUMENT_VOLUME;
            heartbeatTarget = HEARTBEAT_VOLUME;
            break;
        case 1:
            heartbeatTarget = 0.25;
            break;
        case 2:
            heartbeatTarget = 0.20;
            break;
        case 3:
            heartbeatTarget = 0.18;
            break;
        case 4:
            heartbeatTarget = 0.20;
            break;
        case 5:
            argumentTarget = 0.20;
            heartbeatTarget = 0.30;
            break;
        case 6:
            heartbeatTarget = 0.12;
            break;
        case 7:
            heartbeatTarget = 0.04;
            break;
        default:
            argumentTarget = 0;
            heartbeatTarget = 0;
    }

    fadeAudioMix(argumentTarget, heartbeatTarget);
}




// =========================================
// OPEN THE MEMORY DOOR
// =========================================

function openMemoryDoor() {

    // Prevent repeated clicks.

    if (doorOpened) return;

    doorOpened = true;

    openDoorButton.disabled = true;

    // Initialize Web Audio synchronously inside the trusted click.
    initializeAudioRouting();
    resumeAudioContext();

    if (soundEnabled) {
        rampGain(backgroundMusic, MUSIC_VOLUME);
        rampGain(ambientAudio, AMBIENT_VOLUME);
        rampGain(doorAudio, DOOR_VOLUME);
        authorizeSilentTrack(argumentAudio);
        authorizeSilentTrack(heartbeatAudio);

        safePlay(backgroundMusic);
        safePlay(ambientAudio);

        doorAudio.currentTime = 0;
        safePlay(doorAudio);
    }


    // Start CSS door animation.

    doorScene.classList.add("open");


    // Wait for the door to finish opening.

    setTimeout(() => {

        doorAudio.pause();


        // Fade the hallway into darkness.

        doorScene.classList.add("fade-out");


        setTimeout(() => {

            // Completely remove the hallway.

            doorScene.hidden = true;

            doorFinished = true;


            // Restore access to the journey.

            journey.inert = false;


            // Begin the red thread animation.

            startIntro();


            journey.focus({

                preventScroll: true

            });


        }, reduced.matches ? 0 : DOOR_FADE_DURATION);


    }, reduced.matches ? 0 : DOOR_DURATION);

}


// =========================================
// DOOR INTERACTION
// =========================================

openDoorButton.addEventListener(

    "click",

    openMemoryDoor

);


memoryDoor.addEventListener(

    "click",

    openMemoryDoor

);

document.addEventListener(
    "pointerdown",
    resumeAudioContext,
    { passive: true }
);


// =========================================
// STOP AUDIO WHEN LEAVING PAGE 2
// =========================================

window.addEventListener(

    "pagehide",

    () => {
        stopAllAudio();

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
            previousFrame = null;
        }
    }

);

window.addEventListener("pageshow", event => {
    if (!event.persisted) return;

    resumeAudioContext();

    if (doorFinished) {
        rampGain(backgroundMusic, MUSIC_VOLUME);
        rampGain(ambientAudio, AMBIENT_VOLUME);
        safePlay(backgroundMusic);
        safePlay(ambientAudio);
        updateJourneyAudio(currentScene);
    }

    startAnimationLoop();
});

document.addEventListener("visibilitychange", () => {
    if (!audioContext) return;

    if (document.hidden) {
        if (audioContext.state === "running") {
            audioContext.suspend().catch(() => {});
        }
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
            previousFrame = null;
        }
    } else {
        resumeAudioContext();
        if (introFinished) startAnimationLoop();
    }
});


// =========================================
// START PAGE 2
// =========================================


// Hide scrolling instructions during the door.

document.body.classList.add("door-active");


// Prevent scrolling before opening the door.

journey.style.overflowX = "hidden";

journey.inert = true;


// Prepare the red thread.

createThread();
updateThreadCoordinateMapping();
// =========================================
// AUTOPLAY BACKGROUND MUSIC
// =========================================

backgroundMusic.volume = MUSIC_VOLUME;
ambientAudio.volume = AMBIENT_VOLUME;
doorAudio.volume = DOOR_VOLUME;
argumentAudio.volume = 0;
heartbeatAudio.volume = 0;

safePlay(backgroundMusic);


// Fallback if the browser blocks autoplay.

document.addEventListener("click", () => {

    initializeAudioRouting();
    rampGain(backgroundMusic, MUSIC_VOLUME);
    safePlay(backgroundMusic);

}, { once: true });



// =========================================
// SCENE 08 — TWO POSSIBLE ENDINGS
// =========================================


// Get HTML elements.

const rootScene =
    document.getElementById("root");

const cycleChoice =
    document.getElementById("cycle-choice");

const breakingChoice =
    document.getElementById("breaking-choice");

const endingOverlay =
    document.getElementById("ending-overlay");

const endingMessage =
    document.getElementById("ending-message");


// Ending settings.

// Final memory animation settings.

const CHOICE_REVEAL_DELAY = 2000;

const CHOICE_FADE_DURATION = 2000;

const ENDING_DELAY = 6500;

const CYCLE_COLOR = "#E10600";

const TRANSFORMATION_COLOR = "#D9B583";


// Ending states.

let endingSelected = false;
let branchTimer = null;

let choiceTimer = null;


// =========================================
// REVEAL BOTH PATHS
// =========================================


// =========================================
// REVEAL BOTH PATHS — SEQUENTIAL ANIMATION
// =========================================

function updateEndingBranches() {

    if (endingSelected) return;


    const ready =
        active === scenes.length - 1 &&
        currentThread >= paths.length - 0.001;


    if (ready) {

        if (rootScene.classList.contains(
            "branches-ready"
        )) return;


        // STAGE 01:
        // Reveal the two branching threads first.

        rootScene.classList.add(
            "branches-ready"
        );


        // STAGE 02:
        // Reveal the images after 2.5 seconds.

        branchTimer = setTimeout(() => {

            rootScene.classList.add(
                "choices-ready"
            );


            // STAGE 03:
            // Wait until the images finish fading in.

            choiceTimer = setTimeout(() => {

                rootScene.classList.add(
                    "choices-interactive"
                );

                cycleChoice.disabled = false;

                breakingChoice.disabled = false;

            }, reduced.matches
                ? 0
                : CHOICE_FADE_DURATION
            );


        }, reduced.matches
            ? 0
            : CHOICE_REVEAL_DELAY
        );


    } else {

        // Reset the animation if the viewer
        // scrolls away from the final memory.

        clearTimeout(branchTimer);

        clearTimeout(choiceTimer);


        rootScene.classList.remove(
            "branches-ready",
            "choices-ready",
            "choices-interactive"
        );


        cycleChoice.disabled = true;

        breakingChoice.disabled = true;

    }

}



// =========================================
// TRANSFORM THE THREAD COLOR
// =========================================

function transformThread(color) {

    const gradientStops =
        document.querySelectorAll(
            "#ink stop, #branch-gradient stop"
        );


    gradientStops.forEach(stop => {

        stop.style.stopColor = color;

    });

}


// =========================================
// FADE ALL AUDIO BEFORE LEAVING
// =========================================

function fadeEndingAudio(duration = 2000) {
    [backgroundMusic, ambientAudio, doorAudio, argumentAudio, heartbeatAudio]
        .forEach(audio => rampGain(audio, 0, duration));

    argumentAudio.muted = true;
    heartbeatAudio.muted = true;

    setTimeout(() => {
        [backgroundMusic, ambientAudio, doorAudio, argumentAudio, heartbeatAudio]
            .forEach(audio => audio.pause());
    }, reduced.matches ? 0 : duration);

}


// =========================================
// DISPLAY ENDING MESSAGE
// =========================================

function revealEndingOverlay(type, message) {

    endingOverlay.hidden = false;

    endingOverlay.classList.add(type);

    endingMessage.textContent = message;


    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            endingOverlay.classList.add("show");

        });

    });

}


// =========================================
// HANDLE THE VIEWER'S CHOICE
// =========================================

function chooseEnding(choice) {

    // Prevent multiple selections.

    if (endingSelected) return;

    endingSelected = true;

    clearTimeout(branchTimer);
    clearTimeout(choiceTimer);


    // Disable scrolling and other interactions.

    journey.style.overflowX = "hidden";

    journey.inert = true;

    document.body.classList.add("ending-active");

    cycleChoice.disabled = true;

    breakingChoice.disabled = true;


    const isCycle = choice === "cycle";


    // =====================================
    // ENDING 01 — CONTINUE THE CYCLE
    // =====================================

    if (isCycle) {

        rootScene.classList.add("ending-red");


        // Turn the entire thread red.

        transformThread(CYCLE_COLOR);


        // The familiar argument returns.

        fadeAudioMix(0.35, 0.30);

    }


    // =====================================
    // ENDING 02 — TRANSFORMATION
    // =====================================

    else {

        rootScene.classList.add("ending-gold");


        // Pain transforms into awareness.

        transformThread(TRANSFORMATION_COLOR);


        // Release the tension.

        fadeAudioMix(0, 0.04);

    }


    // =====================================
    // TRANSITION TO THE NEXT PAGE
    // =====================================

    const colorDelay = reduced.matches
        ? 0
        : 3000;


    setTimeout(() => {

        if (isCycle) {

            revealEndingOverlay(
                "red",
                "And so it begins again."
            );

        } else {

            revealEndingOverlay(
                "gold",
                "Awareness is only the beginning."
            );

        }


        fadeEndingAudio(2000);

    }, colorDelay);


    setTimeout(() => {

        stopAllAudio();


        if (isCycle) {

            // Return to Page 1.

            window.location.href =
                "../../index.html";

        } else {

            // Enter the space of compassion.

            window.location.href =
                "../page3/index.html";

        }

    }, reduced.matches ? 2500 : ENDING_DELAY);

}


// =========================================
// CHOICE EVENT LISTENERS
// =========================================

cycleChoice.addEventListener("click", () => {

    chooseEnding("cycle");

});


breakingChoice.addEventListener("click", () => {

    chooseEnding("breaking");

});



// =========================================
// WHAT HURT YOU, HURT ME
// PAGE 2 — MEMORY INTERACTIONS
// FINAL STORY CONTENT
// =========================================


(function initializeMemoryInteractions() {


    // =====================================
    // 01. TIMING SETTINGS
    // =====================================

    const SETTINGS = {

        revealDelay: 7500,

        optionsFade: 800,

        reflectionFade: 1500,

        reflectionHold: 1800,

        reflectionFadeOut: 800,

        optionsReturn: 1500

    };


    const reduceMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    // =====================================
    // 02. STORY CONTENT
    // =====================================

    const memoryContent = {


        // =================================
        // SCENE 01 — THE RED THREAD
        // Receiving pain
        // =================================

        parents: {

            title: "The Red Thread",

            mainText:
                "Before you understood the world, you were already learning how to survive in it.",

            narrative: "",

            question:
                "What did you learn to do to feel safe?",


            options: [

                {
                    label: "Stay quiet",

                    response:
                        "Maybe silence will keep me safe."
                },

                {
                    label: "Say sorry",

                    response:
                        "Maybe everything is my fault."
                },

                {
                    label: "Watch their moods",

                    response:
                        "I need to know when it is safe to speak."
                },

                {
                    label: "Try to make them happy",

                    response:
                        "Maybe if I am good enough, they will stop."
                }

            ]

        },


        // =================================
        // SCENE 02 — SILENCE
        // Internalizing pain
        // =================================

        violence: {

            title: "Silence",

            mainText:
                "You learned to turn the pain inward, or build walls of anger around yourself.",

            narrative: "",

            question:
                "What did the pain teach you to believe?",


            options: [

                {
                    label: "I am not good enough.",

                    response:
                        "You begin to mistake your wounds for your worth."
                },

                {
                    label: "My feelings do not matter.",

                    response:
                        "You bury your emotions until silence becomes familiar."
                },

                {
                    label: "I must protect myself.",

                    response:
                        "Anger becomes the armor you wear to hide your vulnerability."
                },

                {
                    label: "It is always someone else's fault.",

                    response:
                        "Blaming others becomes a way to avoid facing your own pain."
                }

            ]

        },


        // =================================
        // SCENE 03 — NOWHERE TO HIDE
        // Projecting pain
        // =================================

        friends: {

            title: "Nowhere to hide",

            mainText:
                "You hoped the world outside would be different.",

            narrative:
                "Sometimes you became the one who was hurt. Sometimes you became the one who hurt others.",

            question:
                "How did you learn to survive among others?",


            options: [

                {
                    label: "Make myself invisible",

                    response:
                        "Perhaps no one will notice me, and no one will hurt me."
                },

                {
                    label: "Change myself to fit in",

                    response:
                        "You begin to lose yourself in the hope of being accepted."
                },

                {
                    label: "Push everyone away",

                    response:
                        "Isolation becomes a place where you feel protected."
                },

                {
                    label: "Hurt others before they hurt me",

                    response:
                        "You begin to seek power by making someone else feel powerless."
                }

            ]

        },


        // =================================
        // SCENE 04 — LOST IN THE NOISE
        // Seeking external validation
        // =================================

        network: {

            title: "Lost in the noise",

            mainText:
                "You searched for somewhere to belong.",

            narrative:
                "Behind the screen, you searched for the things you could not find within yourself.",

            question:
                "What were you searching for behind the screen?",


            options: [

                {
                    label: "Attention and validation",

                    response:
                        "Your sense of worth begins to depend on how others see you."
                },

                {
                    label: "A better version of myself",

                    response:
                        "You compare your unseen struggles to the lives others choose to show."
                },

                {
                    label: "An escape from loneliness",

                    response:
                        "Surrounded by countless voices, you still feel alone."
                },

                {
                    label: "Someone to criticize",

                    response:
                        "Behind the screen, your unspoken anger finds someone else to hurt."
                }

            ]

        },


        // =================================
        // SCENE 05 — ESCAPE
        // Avoiding pain
        // =================================

        fall: {

            title: "Escape",

            mainText:
                "You searched for relief.",

            narrative:
                "You reached for temporary pleasures, hoping to silence a pain that never truly left.",

            question:
                "What were you trying to escape from?",


            options: [

                {
                    label: "The pain of my memories",

                    response:
                        "You try to forget, but what remains unresolved continues to follow you."
                },

                {
                    label: "The weight of my emotions",

                    response:
                        "For a moment, you feel nothing. But the pain is still there."
                },

                {
                    label: "The reality I live in",

                    response:
                        "Temporary pleasure becomes a refuge from a life you struggle to face."
                },

                {
                    label: "The person I have become",

                    response:
                        "The more you try to escape yourself, the harder it becomes to find yourself again."
                }

            ]

        },


        // =================================
        // SCENE 06 — THE ECHO
        // Repeating pain
        // =================================

        couple: {

            title: "The echo",

            mainText:
                "Could the pain become yours to pass on?",

            narrative:
                "Without realizing it, you began to treat those who loved you in the very ways you once feared being treated.",

            question:
                "When love touches your unhealed wounds, how do you respond?",


            options: [

                {
                    label: "React with anger",

                    response:
                        "You hear the voices of your parents in your own words."
                },

                {
                    label: "Control the person I love",

                    response:
                        "Your fear of being hurt becomes another person's loss of freedom."
                },

                {
                    label: "Withdraw and remain silent",

                    response:
                        "The silence that once protected you becomes a distance between you and those who love you."
                },

                {
                    label: "Blame them for how I feel",

                    response:
                        "You place the weight of your past on someone who did not create it."
                },

                {
                    label: "Push them away",

                    response:
                        "In trying to protect yourself from pain, you may hurt the very person who wants to stay."
                }

            ]

        },


        // =================================
        // SCENE 07 — THE PATTERN
        // Recognizing pain
        // =================================

        recognize: {

            title: "The pattern",

            mainText:
                "You begin to notice that the pain is not random.",

            narrative:
                "For the first time, you look within yourself instead of searching for answers in the world around you.",

            question:
                "What do you begin to question?",


            options: [

                {
                    label: "Why do I react this way?",

                    response:
                        "Perhaps your reactions are echoes of experiences you never fully understood."
                },

                {
                    label: "Why am I afraid of being hurt?",

                    response:
                        "The past may be gone, but parts of you are still trying to survive it."
                },

                {
                    label: "Why am I becoming the person who hurt me?",

                    response:
                        "What once caused you pain may have quietly become part of the way you think, feel, and act."
                },

                {
                    label: "Where did this pain begin?",

                    response:
                        "As you follow the thread, you begin to wonder whether this pain truly began with you."
                }

            ]

        }

    };


    // =====================================
    // 03. SHARED INTERACTION ENGINE
    // =====================================

    function createMemoryInteraction(
        sceneId,
        content
    ) {


        // Find the existing memory.

        const scene =
            document.getElementById(sceneId);


        if (!scene) {

            console.warn(
                "Memory scene not found:",
                sceneId
            );

            return;

        }


        const words =
            scene.querySelector(".words");


        if (!words) return;


        // Prevent duplicate interactions.

        if (
            words.querySelector(".memory-interaction")
        ) return;


        // =================================
        // 04. UPDATE EXISTING STORY TEXT
        // =================================

        const heading =
            words.querySelector("h1, h2");


        const mainText =
            words.querySelector("p");


        if (heading) {

            heading.textContent =
                content.title;

        }


        if (mainText) {

            mainText.textContent =
                content.mainText;

        }


        // Add additional narrative if needed.

        if (content.narrative) {

            const narrative =
                document.createElement("p");


            narrative.className =
                "memory-narrative";


            narrative.textContent =
                content.narrative;


            words.appendChild(narrative);

        }


        // =================================
        // 05. CREATE INTERACTION ELEMENTS
        // =================================

        const interaction =
            document.createElement("div");


        interaction.className =
            "memory-interaction";


        // Options container.

        const optionsContainer =
            document.createElement("div");


        optionsContainer.className =
            "memory-options";


        // Question.

        const question =
            document.createElement("div");


        question.className =
            "memory-question";


        question.textContent =
            content.question;


        // Button container.

        const buttonsContainer =
            document.createElement("div");


        buttonsContainer.className =
            "memory-buttons";


        buttonsContainer.setAttribute(
            "role",
            "group"
        );


        buttonsContainer.setAttribute(
            "aria-label",
            content.question
        );


        // Reflection container.

        const reflection =
            document.createElement("div");


        reflection.className =
            "memory-reflection";


        reflection.setAttribute(
            "aria-live",
            "polite"
        );


        reflection.setAttribute(
            "aria-atomic",
            "true"
        );


        // =================================
        // 06. STATE AND TIMERS
        // =================================

        const buttons = [];

        const timers = new Set();


        let busy = false;

        let wasActive = false;


        // Schedule an animation stage.

        function schedule(
            callback,
            duration
        ) {

            const timer = setTimeout(() => {

                timers.delete(timer);


                // Do not continue an interaction
                // after leaving its memory.

                if (
                    !scene.classList.contains("active")
                ) {

                    return;

                }


                callback();

            }, duration);


            timers.add(timer);

        }


        // Cancel pending animation stages.

        function clearTimers() {

            timers.forEach(timer => {

                clearTimeout(timer);

            });


            timers.clear();

        }


        // Enable or disable all options.

        function enableButtons(enabled) {

            buttons.forEach(button => {

                button.disabled = !enabled;

            });

        }


        // Respect reduced motion.

        function motionDuration(duration) {

            return reduceMotion.matches
                ? 0
                : duration;

        }


        // =================================
        // 07. RESET INTERACTION
        // =================================

        function resetInteraction() {

            clearTimers();


            busy = false;


            interaction.classList.remove(

                "is-ready",

                "is-reflecting",

                "show-reflection",

                "fade-reflection"

            );


            reflection.textContent = "";


            optionsContainer.inert = false;


            enableButtons(false);

        }


        // =========================================
        // 08. SEQUENTIAL REVEAL OPTIONS
        // =========================================

        function prepareInteraction() {

            resetInteraction();

            schedule(() => {

                interaction.classList.add(
                    "is-ready"
                );

                schedule(() => {

                    enableButtons(true);

                }, motionDuration(3500));

            }, motionDuration(
                SETTINGS.revealDelay
            ));

        }


        // =================================
        // 09. HANDLE VIEWER SELECTION
        // =================================

        function showResponse(response) {

            if (busy) return;


            if (
                !scene.classList.contains("active")
            ) return;


            busy = true;


            // Disable all options immediately.

            enableButtons(false);


            optionsContainer.inert = true;


            // STAGE 01:
            // Fade out the question and options.

            interaction.classList.add(
                "is-reflecting"
            );


            schedule(() => {


                // STAGE 02:
                // Reveal the inner reflection.

                reflection.textContent =
                    response;


                interaction.classList.add(
                    "show-reflection"
                );


                schedule(() => {


                    // STAGE 03:
                    // Allow time for reflection.

                    schedule(() => {


                        // STAGE 04:
                        // Slowly release the text.

                        interaction.classList.add(
                            "fade-reflection"
                        );


                        schedule(() => {


                            // STAGE 05:
                            // Restore the options.

                            interaction.classList.remove(

                                "is-reflecting",

                                "show-reflection",

                                "fade-reflection"

                            );


                            reflection.textContent = "";


                            schedule(() => {


                                // Allow another choice.

                                busy = false;


                                optionsContainer.inert =
                                    false;


                                enableButtons(true);


                            }, motionDuration(
                                SETTINGS.optionsReturn
                            ));


                        }, motionDuration(
                            SETTINGS.reflectionFadeOut
                        ));


                    }, SETTINGS.reflectionHold);


                }, motionDuration(
                    SETTINGS.reflectionFade
                ));


            }, motionDuration(
                SETTINGS.optionsFade
            ));

        }


        // =================================
        // 10. CREATE ALL OPTION BUTTONS
        // =================================

        content.options.forEach(option => {


            const button =
                document.createElement("button");


            button.type = "button";


            button.className =
                "memory-choice";


            button.textContent =
                option.label;


            button.disabled = true;


            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    event.stopPropagation();


                    showResponse(
                        option.response
                    );

                }
            );


            buttons.push(button);


            buttonsContainer.appendChild(
                button
            );

        });


        // =================================
        // 11. BUILD THE INTERACTION
        // =================================

        optionsContainer.appendChild(
            question
        );


        optionsContainer.appendChild(
            buttonsContainer
        );


        interaction.appendChild(
            optionsContainer
        );


        interaction.appendChild(
            reflection
        );


        scene.appendChild(
            interaction
        );


        // =================================
        // 12. OBSERVE THE ACTIVE MEMORY
        // =================================

        // This connects the interaction to
        // the original scrolling system.
        // No changes to showScene() are needed.

        function updateSceneState() {


            const isActive =
                scene.classList.contains("active");


            if (isActive === wasActive) return;


            wasActive = isActive;


            if (isActive) {

                prepareInteraction();

            } else {

                resetInteraction();

            }

        }


        const observer = new MutationObserver(

            updateSceneState

        );


        observer.observe(scene, {

            attributes: true,

            attributeFilter: ["class"]

        });


        // Check the current state immediately.

        updateSceneState();


        // Clean up when leaving Page 2.

        window.addEventListener(
            "pagehide",
            () => {
                clearTimers();
            }
        );

    }


    // =====================================
    // 13. INITIALIZE ALL SEVEN MEMORIES
    // =====================================

    Object.entries(memoryContent).forEach(

        ([sceneId, content]) => {

            createMemoryInteraction(

                sceneId,

                content

            );

        }

    );


    console.log(
        "Page 2 — Memory interactions initialized."
    );


})();


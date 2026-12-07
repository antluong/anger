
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

const NS = "http://www.w3.org/2000/svg";

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// =========================================
// 02. MAIN SETTINGS
// =========================================


// =========================================
// 02. MAIN SETTINGS
// =========================================

// Door animation

const DOOR_DURATION = 5000;

const DOOR_FADE_DURATION = 1500;


// Red thread opening animation

const INTRO_DURATION = 10000;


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



// =========================================
// 03. ORGANIC RED THREAD SHAPES
// =========================================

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

    // 07 — THREAD
    // dịu hơn, thoáng hơn, chuẩn bị chuyển vàng

    `
    M 0 400
    C 110 360, 200 365, 285 398
    C 365 430, 430 425, 490 390

    C 550 320, 660 282, 770 298
    C 875 313, 950 345, 985 392

    C 1012 428, 985 455, 918 450
    C 830 442, 735 418, 650 392
    C 550 362, 450 354, 380 375

    C 332 388, 325 418, 360 435
    C 430 470, 560 470, 690 448
    C 812 428, 905 420, 960 432
    C 995 440, 1008 460, 990 480

    C 955 515, 888 532, 800 528
    C 698 523, 608 498, 530 465
    C 450 432, 390 430, 360 458

    C 330 487, 335 535, 390 572
    C 460 620, 560 638, 660 625
    C 752 612, 835 580, 905 520
    C 972 462, 1030 430, 1100 400
    `
];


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
// 05. CREATE THREAD GRADIENTS
// =========================================

// Each path has its own coordinate system.
//
// Therefore, each path needs its own color
// instead of sharing one global gradient.

function createGoldGradient() {

    const defs = svg.querySelector("defs");

    const oldGradient =
        document.querySelector("#finalGradient");

    if (oldGradient) {

        oldGradient.remove();

    }


    const gradient = document.createElementNS(
        NS,
        "linearGradient"
    );

    gradient.setAttribute(
        "id",
        "finalGradient"
    );

    gradient.setAttribute(
        "gradientUnits",
        "userSpaceOnUse"
    );

    gradient.setAttribute("x1", "0");
    gradient.setAttribute("y1", "0");

    gradient.setAttribute("x2", "1100");
    gradient.setAttribute("y2", "0");


    const colors = [

        ["0%", "#E10600"],

        ["28%", "#E10600"],

        ["45%", "#690B13"],

        ["65%", "#9C573C"],

        ["82%", "#B88746"],

        ["100%", "#D9B583"]

    ];


    colors.forEach(([offset, color]) => {

        const stop = document.createElementNS(
            NS,
            "stop"
        );

        stop.setAttribute("offset", offset);

        stop.setAttribute(
            "stop-color",
            color
        );

        gradient.appendChild(stop);

    });


    defs.appendChild(gradient);

}


// =========================================
// 06. FIND THE IMAGE REVEAL POINT
// =========================================

// Instead of revealing an image using
// a fixed percentage of the thread,
// find the first point where the thread
// actually reaches x = 440.

function findRevealPoint(path, length) {

    const steps = 1000;


    for (let i = 0; i <= steps; i++) {

        const distance =
            length * i / steps;


        const point =
            path.getPointAtLength(distance);


        if (point.x >= REVEAL_X) {

            return distance / length;

        }

    }


    // Fallback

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


    // Measure the seven original shapes.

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

        const steps = Math.max(

            1,

            Math.ceil(length / 2)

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

    if (progress === lastDrawPosition) return;

    lastDrawPosition = progress;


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


// function createThread() {

//     rope.innerHTML = "";

//     paths = [];


//     createGoldGradient();


//     shapes.forEach((shape, index) => {

//         const path = document.createElementNS(
//             NS,
//             "path"
//         );


//         path.setAttribute("d", shape);


//         // Position each path horizontally.

//         path.setAttribute(

//             "transform",

//             `translate(${index * SCENE_WIDTH}, 0)`

//         );


//         path.setAttribute(
//             "class",
//             "strand"
//         );


//         // First six memories remain red.

//         if (index < shapes.length - 1) {

//             path.style.stroke = "#E10600";

//         } else {

//             // Final memory transforms into gold.

//             path.style.stroke =
//                 "url(#finalGradient)";

//         }


//         rope.appendChild(path);


//         const length =
//             path.getTotalLength();



//         // Normalize the path length for animation.

//         path.setAttribute("pathLength", "1000");

//         path.style.strokeDasharray = "1000 1000";

//         path.style.strokeDashoffset = "1000";
//         // Hide the entire thread initially.



//         path.style.visibility = "hidden";


//         const revealPoint = findRevealPoint(
//             path,
//             length
//         );


//         paths.push({

//             element: path,

//             length: length,

//             revealPoint: revealPoint

//         });

//     });

// }


// // =========================================
// // 08. DRAW THE THREAD
// // =========================================


// function drawThread(index, amount) {

//     const path = paths[index];

//     if (!path) return;

//     const progress = clamp(
//         amount,
//         0,
//         1
//     );

//     // Hide the thread until drawing begins.

//     if (progress <= 0) {

//         path.element.style.visibility = "hidden";

//         path.element.style.strokeDasharray =
//             "1000 1000";

//         path.element.style.strokeDashoffset =
//             "1000";

//         return;

//     }

//     path.element.style.visibility = "visible";


//     // When the thread reaches the right edge,
//     // display the entire continuous path.

//     if (progress >= 1) {

//         path.element.style.strokeDasharray =
//             "none";

//         path.element.style.strokeDashoffset =
//             "0";

//         return;

//     }


//     // Draw only from the beginning of the thread.

//     path.element.style.strokeDasharray =
//         "1000 1000";

//     path.element.style.strokeDashoffset =
//         1000 * (1 - progress);

// }



// // Draw all seven connected paths.

// function drawAllThreads(position) {

//     paths.forEach((path, index) => {

//         drawThread(

//             index,

//             position - index

//         );

//     });

// }


// =========================================
// SHOW AND HIDE MEMORIES
// =========================================

function showScene(index) {

    if (active === index) return;

    active = index;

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
// Parents.png slowly fades into view.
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


        // Reveal parents.png only when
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

    const scene = paths[currentScene];


    if (!scene) return;


    // Amount of thread drawn within
    // the current memory.

    const localProgress =

        currentThread - currentScene;


    // Wait until the thread reaches
    // the current image.

    if (

        localProgress >= scene.revealPoint

    ) {

        showScene(currentScene);

    } else {

        // Previous memory fades away.

        showScene(-1);

    }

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

            if (

                Math.abs(
                    targetThread - currentThread
                ) < 0.001

            ) {

                currentThread = targetThread;

            }

        }


        drawAllThreads(currentThread);


        updateMemory();


        animationId =
            requestAnimationFrame(animate);

    }


    animationId =
        requestAnimationFrame(animate);

}


// =========================================
// 15. SCROLL EVENT
// =========================================

journey.addEventListener(

    "scroll",

    updateScroll,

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

window.addEventListener("resize", () => {

    if (!introFinished) return;


    journey.scrollLeft =

        currentScene * journey.clientWidth;


    updateScroll();

});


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

const doorSoundControl =
    document.getElementById("sound-button");


// =========================================
// AUDIO ELEMENTS
// =========================================

const ambientAudio =
    document.getElementById("ambient-audio");

const doorAudio =
    document.getElementById("door-audio");

const argumentAudio =
    document.getElementById("argument-audio");

const heartbeatAudio =
    document.getElementById("heartbeat-audio");


// =========================================
// AUDIO SETTINGS
// =========================================

const AMBIENT_VOLUME = 0.1;

const DOOR_VOLUME = 0.4;

const ARGUMENT_VOLUME = 0.3;

const HEARTBEAT_VOLUME = 0.25;

const AUDIO_FADE_DURATION = 1500;


// Initial audio volume

ambientAudio.volume = AMBIENT_VOLUME;

doorAudio.volume = DOOR_VOLUME;

argumentAudio.volume = 0;

heartbeatAudio.volume = 0;


// Audio states

let soundEnabled = true;

let doorOpened = false;

let doorFinished = false;

let audioFadeFrame = null;


// =========================================
// SAFE AUDIO PLAYBACK
// =========================================

function safePlay(audio) {

    if (!soundEnabled) return;

    audio.play().catch(error => {

        console.log(
            "Audio unavailable:",
            audio.id,
            error
        );

    });

}


// Stop all audio

function stopAllAudio() {

    if (audioFadeFrame !== null) {

        cancelAnimationFrame(audioFadeFrame);

        audioFadeFrame = null;

    }

    ambientAudio.pause();

    doorAudio.pause();

    argumentAudio.pause();

    heartbeatAudio.pause();

}


// =========================================
// SMOOTH AUDIO TRANSITION
// =========================================

// Change argument and heartbeat volume
// gradually instead of stopping suddenly.

function fadeAudioMix(argumentTarget, heartbeatTarget) {

    if (audioFadeFrame !== null) {

        cancelAnimationFrame(audioFadeFrame);

    }

    if (!soundEnabled) {

        audioFadeFrame = null;

        return;

    }

    const argumentStart =
        argumentAudio.volume;

    const heartbeatStart =
        heartbeatAudio.volume;

    const startTime = performance.now();


    function animateAudio(timestamp) {

        const progress = clamp(

            (timestamp - startTime) /
            AUDIO_FADE_DURATION,

            0,

            1

        );


        argumentAudio.volume =

            argumentStart +

            (argumentTarget - argumentStart)

            * progress;


        heartbeatAudio.volume =

            heartbeatStart +

            (heartbeatTarget - heartbeatStart)

            * progress;


        if (progress < 1) {

            audioFadeFrame =
                requestAnimationFrame(animateAudio);

        } else {

            audioFadeFrame = null;

        }

    }

    audioFadeFrame =
        requestAnimationFrame(animateAudio);

}


// =========================================
// AUDIO DURING EACH MEMORY
// =========================================

function updateJourneyAudio(index) {

    if (!soundEnabled || !doorFinished) return;


    let argumentTarget = 0;

    let heartbeatTarget = 0;


    switch (index) {

        // Parents arguing

        case 0:

            argumentTarget = ARGUMENT_VOLUME;

            heartbeatTarget = HEARTBEAT_VOLUME;

            break;


        // Childhood violence

        case 1:

            heartbeatTarget = 0.25;

            break;


        // School bullying

        case 2:

            heartbeatTarget = 0.2;

            break;


        // Social pressure

        case 3:

            heartbeatTarget = 0.18;

            break;


        // Losing yourself

        case 4:

            heartbeatTarget = 0.2;

            break;


        // Repeating the cycle
        // The parents' argument returns as an echo.

        case 5:

            argumentTarget = 0.15;

            heartbeatTarget = 0.25;

            break;


        // Root of pain
        // Quiet and reflection.

        case 6:

            argumentTarget = 0;

            heartbeatTarget = 0.04;

            break;


        // Between memories

        default:

            argumentTarget = 0;

            heartbeatTarget = 0;

    }


    fadeAudioMix(
        argumentTarget,
        heartbeatTarget
    );

}


// =========================================
// SOUND ON / OFF
// =========================================

function updateSoundControl() {

    doorSoundControl.textContent =

        soundEnabled

            ? "Sound: On"

            : "Sound: Off";


    doorSoundControl.setAttribute(

        "aria-pressed",

        String(soundEnabled)

    );

}


doorSoundControl.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    updateSoundControl();


    // Turn sound OFF

    if (!soundEnabled) {

        stopAllAudio();

        return;

    }


    // Turn sound ON

    safePlay(ambientAudio);


    // If the door is currently opening,
    // resume its sound.

    if (doorOpened && !doorFinished) {

        if (!doorAudio.ended) {

            safePlay(doorAudio);

        }

        argumentAudio.volume = 0;

        heartbeatAudio.volume = 0;

        safePlay(argumentAudio);

        safePlay(heartbeatAudio);

    }


    // Resume the current memory's audio.

    if (doorFinished) {

        argumentAudio.volume = 0;

        heartbeatAudio.volume = 0;

        safePlay(argumentAudio);

        safePlay(heartbeatAudio);

        updateJourneyAudio(active);

    }

});


// =========================================
// OPEN THE MEMORY DOOR
// =========================================

function openMemoryDoor() {

    // Prevent repeated clicks.

    if (doorOpened) return;

    doorOpened = true;

    openDoorButton.disabled = true;


    // Start audio through the viewer's click.
    // This helps avoid browser autoplay blocking.

    if (soundEnabled) {

        safePlay(ambientAudio);


        // Play the door opening sound once.

        doorAudio.currentTime = 0;

        safePlay(doorAudio);


        // Prepare the other audio tracks silently.

        argumentAudio.volume = 0;

        heartbeatAudio.volume = 0;

        safePlay(argumentAudio);

        safePlay(heartbeatAudio);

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


// =========================================
// STOP AUDIO WHEN LEAVING PAGE 2
// =========================================

window.addEventListener(

    "pagehide",

    stopAllAudio

);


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


// Set initial audio control.

updateSoundControl();


// IMPORTANT:
//
// Do NOT call startIntro() here.
//
// The thread animation begins only
// after the viewer opens the door.

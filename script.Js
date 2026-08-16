// ======================================
// RANDOM STARS
// ======================================

const starsContainer =
    document.getElementById("stars");

if (starsContainer) {

    for (let i = 0; i < 200; i++) {

        const star =
            document.createElement("div");

        star.classList.add("star");

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        starsContainer.appendChild(star);
    }
}


// ======================================
// SHOOTING STARS
// ======================================

const shootingContainer =
    document.getElementById("shooting-stars");

function createShootingStar() {

    if (!shootingContainer) return;

    const star =
        document.createElement("div");

    star.classList.add("shooting-star");

    star.style.left =
        Math.random() * 70 + "%";

    star.style.top =
        Math.random() * 40 + "%";

    shootingContainer.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 2000);
}

setInterval(createShootingStar, 4000);


// ======================================
// FLOATING PARTICLES
// ======================================

const particleContainer =
    document.getElementById("particles");

function createParticle() {

    if (!particleContainer) return;

    const particle =
        document.createElement("div");

    particle.classList.add("particle");

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    particleContainer.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 10000);
}

setInterval(createParticle, 300);


// ======================================
// ENTER STORY BUTTON
// ======================================

const enterStory =
    document.getElementById("enterStory");

if (enterStory) {

    enterStory.addEventListener(
        "click",
        () => {

            goToChapter("chapter1");

        }
    );
}


// ======================================
// CHAPTER NAVIGATION
// ======================================

function goToChapter(id) {

    const chapter =
        document.getElementById(id);

    if (!chapter) return;

    chapter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ======================================
// MEMORY CARDS
// ======================================

const memoryButtons =
    document.querySelectorAll(
        ".memory-button"
    );

memoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            const memory =
                this.closest(".memory-card");

            if (!memory) return;

            memory.classList.toggle("open");

            if (
                memory.classList.contains("open")
            ) {

                this.textContent =
                    "Close Memory";

            } else {

                this.textContent =
                    "Open Memory";

            }

        }
    );

});


// ======================================
// MEMORY FADE-IN
// ======================================

const memories =
    document.querySelectorAll(
        ".memory-card"
    );

if (memories.length > 0) {

    const memoryObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    memories.forEach(memory => {

        memory.style.opacity = "0";

        memory.style.transform =
            "translateY(50px)";

        memory.style.transition =
            "opacity 1s ease, transform 1s ease";

        memoryObserver.observe(memory);

    });

}


// ======================================
// MUSIC SYSTEM
// ======================================

const music =
    document.getElementById(
        "backgroundMusic"
    );

const musicButton =
    document.getElementById("musicBtn");

let playing = false;

if (music) {

    music.volume = 0.5;

}


if (musicButton && music) {

    musicButton.addEventListener(
        "click",
        () => {

            if (playing) {

                music.pause();

                musicButton.textContent =
                    "🔇 Music";

                playing = false;

            } else {

                music.play()
                    .then(() => {

                        musicButton.textContent =
                            "🔊 Music";

                        playing = true;

                    })
                    .catch(error => {

                        console.log(
                            "Music could not start:",
                            error
                        );

                    });

            }

        }
    );

}


// ======================================
// VOLUME CONTROL
// ======================================

const volume =
    document.getElementById("volume");

if (volume && music) {

    volume.addEventListener(
        "input",
        () => {

            music.volume =
                Number(volume.value);

        }
    );

}


// ======================================
// RAIN SYSTEM
// ======================================

function createRain() {

    const sky =
        document.getElementById("sky");

    if (!sky) return;

    const rain =
        document.createElement("div");

    rain.classList.add("rain-drop");

    rain.style.left =
        Math.random() * 100 + "%";

    sky.appendChild(rain);

    setTimeout(() => {

        rain.remove();

    }, 1000);
}


let rainInterval = null;


// ======================================
// START RAIN
// ======================================

function startRain() {

    if (rainInterval) return;

    rainInterval =
        setInterval(
            createRain,
            100
        );
}


// ======================================
// STOP RAIN
// ======================================

function stopRain() {

    if (!rainInterval) return;

    clearInterval(rainInterval);

    rainInterval = null;
}


// ======================================
// AUTOMATIC RAIN
// ======================================

const chapter5 =
    document.getElementById("chapter5");

const chapter6 =
    document.getElementById("chapter6");


if (chapter5 && chapter6) {

    const rainObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (
                        entry.target === chapter5 &&
                        entry.isIntersecting
                    ) {

                        startRain();

                    }


                    if (
                        entry.target === chapter6 &&
                        entry.isIntersecting
                    ) {

                        stopRain();

                    }

                });

            },
            {
                threshold: 0.25
            }
        );


    rainObserver.observe(chapter5);

    rainObserver.observe(chapter6);

}


// ======================================
// FINAL LETTER
// ======================================

const openLetter =
    document.getElementById("openLetter");

const finalLetter =
    document.getElementById("finalLetter");


if (openLetter && finalLetter) {

    openLetter.addEventListener(
        "click",
        () => {

            finalLetter.style.display =
                "block";

            openLetter.style.display =
                "none";

            finalLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );

}


// ======================================
// PART 3
// CHAPTER FADE-IN
// ======================================

const chapterSections =
    document.querySelectorAll(".chapter");


if (chapterSections.length > 0) {

    const chapterObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "chapter-visible"
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    chapterSections.forEach(chapter => {

        chapterObserver.observe(chapter);

    });

}
// ======================================
// PART 3
// CHAPTER PROGRESS INDICATOR
// ======================================

const currentChapter =
document.getElementById("currentChapter");

if (
    currentChapter &&
    chapterSections.length > 0
) {

    const progressObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {
                        return;
                    }

                    const id =
                        entry.target.id;

                    const chapterNames = {

                        chapter1:
                            "Chapter 1",

                        chapter2:
                            "Chapter 2",

                        chapter3:
                            "Chapter 3",

                        chapter4:
                            "Chapter 4",

                        chapter5:
                            "Chapter 5",

                        chapter6:
                            "Chapter 6",

                        letterScreen:
                            "Final Letter"

                    };

                    if (
                        chapterNames[id]
                    ) {

                        currentChapter.textContent =
                            chapterNames[id];

                    }

                });

            },
            {
                threshold: 0.35
            }
        );


    chapterSections.forEach(
        chapter => {

            progressObserver.observe(
                chapter
            );

        }
    );

}
// ======================================
// PART 3
// INTERACTIVE STORY TIMELINE
// ======================================

const timelineDots =
document.querySelectorAll(
    ".timeline-dot"
);

timelineDots.forEach(dot => {

    dot.addEventListener(
        "click",
        () => {

            const chapterId =
                dot.dataset.chapter;

            if (!chapterId) return;

            goToChapter(
                chapterId
            );

        }
    );

});
// ======================================
// SECRET SURPRISE
// ======================================

const secretButton =
document.getElementById("secretButton");

const secretMessage =
document.getElementById("secretMessage");

const closeSecret =
document.getElementById("closeSecret");

if (
    secretButton &&
    secretMessage &&
    closeSecret
) {

    secretButton.addEventListener(
        "click",
        () => {

            secretMessage.style.display =
                "flex";

        }
    );


    closeSecret.addEventListener(
        "click",
        () => {

            secretMessage.style.display =
                "none";

        }
    );

}

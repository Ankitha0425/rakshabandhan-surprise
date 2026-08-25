/* =====================================================
   ELEMENTS
===================================================== */

const giftButton =
    document.getElementById("giftButton");

const openingScreen =
    document.getElementById("openingScreen");

const birthdayScreen =
    document.getElementById("birthdayScreen");

const birthdayMusic =
    document.getElementById("birthdayMusic");

const continueButton =
    document.getElementById("continueButton");

const reasonsScreen =
    document.getElementById("reasonsScreen");

const reasonsContinue =
    document.getElementById("reasonsContinue");

const memoryScreen =
    document.getElementById("memoryScreen");

const nextMemory =
    document.getElementById("nextMemory");

const memoryImage =
    document.getElementById("memoryImage");

const memoryNumber =
    document.getElementById("memoryNumber");

const memoryTitle =
    document.getElementById("memoryTitle");

const memoryText =
    document.getElementById("memoryText");

const memoryDots =
    document.querySelectorAll(".memory-dots span");

const letterScreen =
    document.getElementById("letterScreen");

const envelopeButton =
    document.getElementById("envelopeButton");

const openedLetterScreen =
    document.getElementById("openedLetterScreen");

const letterContinue =
    document.getElementById("letterContinue");

const finalScreen =
    document.getElementById("finalScreen");

const cakeButton =
    document.getElementById("cakeButton");


/* =====================================================
   CONFETTI FUNCTION
===================================================== */

function celebrationConfetti(amount = 120) {

    if (typeof confetti !== "function") {
        return;
    }

    confetti({
        particleCount: amount,
        spread: 100,
        startVelocity: 40,
        origin: {
            x: 0.5,
            y: 0.6
        }
    });
}


/* =====================================================
   GIFT BUTTON
===================================================== */

giftButton.addEventListener("click", function () {

    /* Start music */

    birthdayMusic.play().catch(function () {
        console.log("Music will require user interaction.");
    });


    /* Confetti */

    celebrationConfetti(180);


    setTimeout(function () {

        celebrationConfetti(80);

    }, 400);


    /* Hide opening */

    openingScreen.classList.remove("active");


    setTimeout(function () {

        birthdayScreen.classList.add("show");

    }, 500);

});


/* =====================================================
   BIRTHDAY → REASONS
===================================================== */

continueButton.addEventListener("click", function () {

    birthdayScreen.classList.remove("show");

    setTimeout(function () {

        reasonsScreen.classList.add("show");

    }, 400);

});


/* =====================================================
   REASONS → MEMORY
===================================================== */

reasonsContinue.addEventListener("click", function () {

    reasonsScreen.classList.remove("show");

    setTimeout(function () {

        memoryScreen.classList.add("show");

    }, 400);

});


/* =====================================================
   MEMORY DATA
===================================================== */

const memories = [

    {
        image: "images/pic1.jpeg",

        title: "Where it all began ❤️",

        text:
        "Some moments may look ordinary, but they become precious because of the people we share them with."
    },

    {
        image: "images/pic2.jpeg",

        title: "The laughs we can't explain 😂",

        text:
        "Nobody needs to understand our random conversations and crazy laughs. That's what makes them ours."
    },

    {
        image: "images/pic3.jpeg",

        title: "Little moments, big memories 🫂",

        text:
        "The simplest moments somehow become the ones we remember forever."
    },

    {
        image: "images/pic4.jpeg",

        title: "Another beautiful memory ✨",

        text:
        "Looking back at this makes me realise how many beautiful moments we've collected."
    },

    {
        image: "images/pic5.jpeg",

        title: "The chaos we call life 😂",

        text:
        "From serious conversations to complete nonsense... somehow we made memories out of everything."
    },

    {
        image: "images/pic6.jpeg",

        title: "Always a good time 📸",

        text:
        "Every picture has a story, and every story has a little piece of us."
    },

    {
        image: "images/pic7.jpeg",

        title: "More memories loading... 💕",

        text:
        "We've already created so many memories, and I know there are many more waiting for us."
    },

    {
        image: "images/pic8.jpeg",

        title: "Forever grateful for you 🌸",

        text:
        "Some people become a beautiful part of your life without even trying."
    },

    {
        image: "images/pic9.jpeg",

        title: "Only the beginning ❤️",

        text:
        "Nine pictures could never capture everything. Here's to all the memories still waiting for us."
    }

];


let currentMemory = 0;


/* =====================================================
   UPDATE MEMORY
===================================================== */

function updateMemory() {

    const memory =
        memories[currentMemory];


    memoryImage.classList.add("change");


    setTimeout(function () {

        memoryImage.src =
            memory.image;

        memoryTitle.textContent =
            memory.title;

        memoryText.textContent =
            memory.text;

        memoryNumber.textContent =
            `MEMORY ${String(currentMemory + 1).padStart(2, "0")} / 09`;


        memoryDots.forEach(
            function (dot, index) {

                dot.classList.toggle(
                    "active",
                    index === currentMemory
                );

            }
        );


        memoryImage.classList.remove("change");

    }, 350);

}


/* =====================================================
   NEXT MEMORY
===================================================== */

nextMemory.addEventListener("click", function () {

    if (currentMemory <
        memories.length - 1) {

        currentMemory++;

        updateMemory();

        return;
    }


    /* Memory 9 finished */

    celebrationConfetti(80);

    memoryScreen.classList.remove("show");

    setTimeout(function () {

        letterScreen.classList.add("show");

    }, 500);

});


/* =====================================================
   ENVELOPE
===================================================== */

envelopeButton.addEventListener("click", function () {

    const flap =
        document.querySelector(".envelope-flap");

    const paper =
        document.querySelector(".letter-paper");


    flap.style.transform =
        "rotateX(180deg)";


    paper.style.transform =
        "translateY(-70px)";


    setTimeout(function () {

        openedLetterScreen.classList.add("show");

        celebrationConfetti(90);

    }, 700);

});


/* =====================================================
   LETTER → FINAL SCREEN
===================================================== */

letterContinue.addEventListener("click", function () {

    celebrationConfetti(160);

    openedLetterScreen.classList.remove("show");

    letterScreen.classList.remove("show");


    setTimeout(function () {

        finalScreen.classList.add("show");

    }, 400);

});


/* =====================================================
   FINAL CELEBRATION
===================================================== */

cakeButton.addEventListener("click", function () {

    celebrationConfetti(220);


    let duration =
        3000;

    let end =
        Date.now() + duration;


    const fireworks =
        setInterval(function () {

            if (Date.now() > end) {

                clearInterval(fireworks);

                return;
            }


            confetti({

                particleCount: 30,

                angle:
                    Math.random() * 60 + 60,

                spread: 55,

                origin: {
                    x: 0,
                    y: 0.6
                }

            });


            confetti({

                particleCount: 30,

                angle:
                    Math.random() * 60 + 60,

                spread: 55,

                origin: {
                    x: 1,
                    y: 0.6
                }

            });

        }, 250);

});


/* =====================================================
   FLOATING HEARTS
===================================================== */

const canvas =
    document.getElementById("heartCanvas");

const ctx =
    canvas.getContext("2d");


let hearts = [];


function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


window.addEventListener(
    "resize",
    resizeCanvas
);


resizeCanvas();


class Heart {

    constructor() {

        this.x =
            Math.random() *
            canvas.width;

        this.y =
            canvas.height +
            Math.random() * 100;

        this.size =
            Math.random() * 15 + 8;

        this.speed =
            Math.random() * 0.8 + 0.3;

        this.opacity =
            Math.random() * 0.35 + 0.1;

    }


    update() {

        this.y -=
            this.speed;


        if (this.y < -30) {

            this.y =
                canvas.height + 30;

            this.x =
                Math.random() *
                canvas.width;

        }

    }


    draw() {

        ctx.save();

        ctx.globalAlpha =
            this.opacity;

        ctx.font =
            `${this.size}px serif`;

        ctx.fillText(
            "♡",
            this.x,
            this.y
        );

        ctx.restore();

    }

}


for (
    let i = 0;
    i < 35;
    i++
) {

    hearts.push(
        new Heart()
    );

}


function animateHearts() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    hearts.forEach(
        function (heart) {

            heart.update();

            heart.draw();

        }
    );


    requestAnimationFrame(
        animateHearts
    );

}


animateHearts();
// ======================================
// GSAP Registration
// ======================================

gsap.registerPlugin(Draggable);

// ======================================
// Elements
// ======================================

const body = document.body;

const lamp = document.querySelector(".lamp-svg");

const bead = document.querySelector(".bead");

const cord = document.querySelector(".cord");

const dragArea = document.querySelector(".drag-area");

const beam = document.querySelector(".light-beam");

const login = document.querySelector(".login-wrapper");

const bulb = document.querySelector(".bulb");

const particles = document.querySelector(".particles");

// ======================================
// State
// ======================================

let lampOn = false;

// ======================================
// Click Sound
// ======================================

const click = new Audio(
    "https://assets.codepen.io/605876/click.mp3"
);

// ======================================
// Initial State
// ======================================

gsap.set(login,{
    opacity:0,
    y:40
});

gsap.set(beam,{
    opacity:0
});

gsap.set(particles,{
    opacity:0
});

// ======================================
// Turn Lamp ON
// ======================================

function turnOn(){

    body.classList.add("light");

    gsap.timeline()

    .to(beam,{
        opacity:1,
        duration:.5
    })

    .to(login,{
        opacity:1,
        y:0,
        duration:.6
    },"<")

    .to(particles,{
        opacity:1,
        duration:.6
    },"<")

    .to(bulb,{
        duration:.3,
        attr:{
            fill:"#ffd65a"
        }
    });

}

// ======================================
// Turn Lamp OFF
// ======================================

function turnOff(){

    body.classList.remove("light");

    gsap.timeline()

    .to(login,{
        opacity:0,
        y:40,
        duration:.4
    })

    .to(beam,{
        opacity:0,
        duration:.4
    },"<")

    .to(particles,{
        opacity:0,
        duration:.4
    },"<")

    .to(bulb,{
        duration:.3,
        attr:{
            fill:"#888"
        }
    });

}

// ======================================
// Swing Animation
// ======================================

function swingLamp(){

    gsap.fromTo(

        lamp,

        {
            rotation:-5,
            transformOrigin:"130px 0px"
        },

        {
            rotation:5,
            duration:.3,
            yoyo:true,
            repeat:5,
            ease:"power1.inOut"
        }

    );

}
// ======================================
// Draggable Pull Cord
// ======================================

Draggable.create(dragArea, {

    type: "y",

    bounds: {
        minY: 0,
        maxY: 70
    },

    onPress() {

        gsap.to(bead, {
            scale: 1.15,
            duration: 0.15
        });

    },

    onDrag() {

        // Move bead
        gsap.set(bead, {
            y: this.y
        });

        // Stretch cord
        gsap.set(cord, {
            attr: {
                y2: 210 + this.y
            }
        });

    },

    onRelease() {

        gsap.to(bead, {
            scale: 1,
            duration: 0.2
        });

        // Toggle only if pulled enough
        if (this.y > 40) {

            lampOn = !lampOn;

            click.currentTime = 0;
            click.play().catch(() => {});

            swingLamp();

            if (lampOn) {
                turnOn();
            } else {
                turnOff();
            }
        }

        // Return bead
        gsap.to(bead, {
            y: 0,
            duration: 0.35,
            ease: "elastic.out(1,0.4)"
        });

        // Return cord
        gsap.to(cord, {
            attr: {
                y2: 210
            },
            duration: 0.35,
            ease: "elastic.out(1,0.4)"
        });

        // Reset draggable
        gsap.set(dragArea, {
            y: 0
        });

        this.update();

    }

});

// ======================================
// Login
// ======================================

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();

    if (username === "admin" && password === "1234") {

        gsap.to(".login-card", {

            scale: 1.03,
            duration: 0.15,
            yoyo: true,
            repeat: 1

        });

        setTimeout(() => {

            alert("Login Successful!");

        }, 250);

    } else {

        gsap.fromTo(".login-card",

            {
                x: -8
            },

            {
                x: 8,
                repeat: 5,
                yoyo: true,
                duration: 0.05,
                onComplete() {
                    gsap.set(".login-card", {
                        x: 0
                    });
                }
            }

        );

        alert("Invalid Username or Password");

    }

});

// ======================================
// Mouse Parallax
// ======================================

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;

    gsap.to(".login-card", {

        x: x,
        y: y,
        duration: 0.6

    });

});

// ======================================
// Floating Lamp Animation
// ======================================

gsap.to(".lamp-svg", {

    y: 4,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut",

    duration: 2.5

});

// ======================================
// Idle Bulb Glow
// ======================================

gsap.to(".bulb", {

    scale: 1.04,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut",

    duration: 1.5

});
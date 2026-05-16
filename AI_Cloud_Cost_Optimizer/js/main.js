/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        navbar.style.background = "rgba(5,8,22,0.85)";
        navbar.style.backdropFilter = "blur(18px)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";

    }

    else{

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "blur(0px)";
        navbar.style.boxShadow = "none";

    }

});


/* =========================
   ACTIVE NAV LINK
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 180;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if(link.getAttribute("href").includes(current)){

            link.classList.add("active-link");

        }

    });

});


/* =========================
   COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll(".stat-card h2, .metric-card h2");

counters.forEach(counter => {

    const updateCounter = () => {

        const text = counter.innerText;

        const target = parseInt(text.replace(/\D/g,''));

        const count = +counter.getAttribute("data-count") || 0;

        const increment = target / 80;

        if(count < target){

            const updated = Math.ceil(count + increment);

            counter.setAttribute("data-count", updated);

            counter.innerText = text.includes('%')
                ? updated + '%'
                : text.includes('$')
                ? '$' + updated.toLocaleString()
                : updated + '+';

            setTimeout(updateCounter, 25);

        }

        else{

            counter.innerText = text;

        }

    };

    updateCounter();

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".feature-card, .metric-card, .chart-card, .recommendation-card, .preview-card"
);

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.88;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < triggerBottom){

            element.classList.add("show-reveal");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================
   FLOATING GLOW EFFECT
========================= */

const glow1 = document.querySelector(".glow-1");
const glow2 = document.querySelector(".glow-2");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    glow1.style.transform =
        `translate(${x * 40}px, ${y * 40}px)`;

    glow2.style.transform =
        `translate(-${x * 40}px, -${y * 40}px)`;

});


/* =========================
   BUTTON MICRO INTERACTION
========================= */

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .nav-btn, .sidebar-btn"
);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.02)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px) scale(1)";

    });

});


/* =========================
   HERO PARALLAX EFFECT
========================= */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const scrollValue = window.scrollY;

    if(hero){

        hero.style.transform =
            `translateY(${scrollValue * 0.08}px)`;
    }

});

/* =========================
   HERO TYPING EFFECT
========================= */

const typingText = document.getElementById("typing-text");

const words = [

    "Optimize Cloud Costs With AI",
    "Monitor Infrastructure In Real Time",
    "Reduce Unnecessary Cloud Spending",
    "Scale Smarter With CloudAI"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typingText.textContent =
            currentWord.substring(0, charIndex--);

    }

    else{

        typingText.textContent =
            currentWord.substring(0, charIndex++);

    }

    let speed = isDeleting ? 50 : 100;

    if(!isDeleting && charIndex === currentWord.length){

        speed = 1800;
        isDeleting = true;

    }

    else if(isDeleting && charIndex === 0){

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;

        speed = 500;
    }

    setTimeout(typeEffect, speed);

}

typeEffect();

// =====================================
// WILLY JOHN JOSEPH - PORTFOLIO
// JavaScript
// =====================================

// 1. Select page sections
const sections = document.querySelectorAll(".section");

// 2. Select navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// 3. Navbar scroll effect
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

// 4. Section reveal animation
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    sections.forEach(section => {
        section.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach(section => {
        observer.observe(section);
    });

} else {

    sections.forEach(section => {
        section.classList.add("visible");
    });

}

// 5. Highlight active navigation link
window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// 6. Console confirmation
console.log("Willy John Joseph Portfolio Loaded Successfully!");

// TYPING ANIMATION
const typingText = document.getElementById("typing-text");

if (typingText) {
    const text = "Aspiring SOC Analyst";
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    typeWriter();
}

// =====================================
// 7. CYBERSECURITY NETWORK ANIMATION
// =====================================

if (!prefersReducedMotion) {

    const canvas = document.createElement("canvas");
    canvas.id = "network-canvas";
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    let particles = [];
    let width, height;

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

        const particleCount = Math.min(
            70,
            Math.floor((width * height) / 18000)
        );

        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4
            });
        }
    }

    function animateNetwork() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, i) => {

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = "#ff3333";
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];

                const dx = p.x - other.x;
                const dy = p.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.strokeStyle =
                        `rgba(255, 40, 40, ${0.25 * (1 - distance / 120)})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animateNetwork);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    animateNetwork();
}

// =====================================
// 8. SKILL BAR ANIMATION
// =====================================

const skillBars = document.querySelectorAll(".skill-progress");

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    const skillObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

} else {
    skillBars.forEach(bar => {
        bar.classList.add("animate");
    });
}

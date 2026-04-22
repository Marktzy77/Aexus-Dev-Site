// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Loading Screen Animation
const loader = document.getElementById("loader");
const loaderProgress = document.getElementById("loaderProgress");
const loaderCounter = document.getElementById("loaderCounter");
const loaderChars = document.querySelectorAll(".loader .char");

gsap.fromTo(
    loaderChars,
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: "power3.out" },
);

let progress = 0;
const loadingInterval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
        progress = 100;
        clearInterval(loadingInterval);
        setTimeout(() => {
            gsap.to(loaderChars, {
                y: -100,
                opacity: 0,
                stagger: 0.05,
                duration: 0.5,
                ease: "power4.in",
            });
            setTimeout(() => {
                loader.classList.add("hidden");
                initAnimations();
            }, 600);
        }, 500);
    }
    loaderProgress.style.width = progress + "%";
    loaderCounter.textContent = Math.floor(progress) + "%";
}, 100);

// Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + "%";
});

// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const hoverElements = document.querySelectorAll('[data-cursor="hover"]');

let mouseX = 0,
    mouseY = 0;
let outlineX = 0,
    outlineY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
});

document.addEventListener("mousedown", () =>
    cursorOutline.classList.add("click"),
);
document.addEventListener("mouseup", () =>
    cursorOutline.classList.remove("click"),
);

function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    cursorOutline.style.left = outlineX + "px";
    cursorOutline.style.top = outlineY + "px";
    requestAnimationFrame(animateCursor);
}
animateCursor();

hoverElements.forEach((el) => {
    el.addEventListener("mouseenter", () =>
        cursorOutline.classList.add("hover"),
    );
    el.addEventListener("mouseleave", () =>
        cursorOutline.classList.remove("hover"),
    );
});

// Magnetic Button Effect (desktop only)
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
if (!isTouchDevice) {
    const magneticBtns = document.querySelectorAll(".magnetic-btn");
    magneticBtns.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0, 0)";
        });
    });
}

// Navigation Background on Scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Hover Image Reveal for Projects
const hoverReveal = document.getElementById("hoverReveal");
const hoverRevealImg = document.getElementById("hoverRevealImg");
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    const imgSrc = card.getAttribute("data-image");
    if (!isTouchDevice) {
        card.addEventListener("mouseenter", () => {
            hoverRevealImg.src = imgSrc;
            hoverReveal.classList.add("active");
        });
        card.addEventListener("mouseleave", () => {
            hoverReveal.classList.remove("active");
        });
        card.addEventListener("mousemove", (e) => {
            gsap.to(hoverReveal, {
                x: e.clientX - 150,
                y: e.clientY - 200,
                duration: 0.3,
                ease: "power2.out",
            });
        });
    } else {
        card.addEventListener(
            "touchstart",
            () => {
                card.style.transform = "scale(0.98)";
            },
            { passive: true },
        );
        card.addEventListener(
            "touchend",
            () => {
                card.style.transform = "scale(1)";
            },
            { passive: true },
        );
    }
});

// Initialize Animations after loader
function initAnimations() {
    const heroTitle = document.getElementById("heroTitle");
    heroTitle.classList.add("animate");

    const staggerItems = document.querySelectorAll(".stagger-item");
    const staggerObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(
                        () => entry.target.classList.add("visible"),
                        index * 100,
                    );
                    staggerObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 },
    );
    staggerItems.forEach((item) => staggerObserver.observe(item));

    const cards = document.querySelectorAll(".project-card");
    const cardObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(
                        () => entry.target.classList.add("visible"),
                        index * 150,
                    );
                    cardObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 },
    );
    cards.forEach((card) => cardObserver.observe(card));

    const skillTags = document.querySelectorAll(".skill-tag");
    const skillsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    skillTags.forEach((tag, index) => {
                        setTimeout(
                            () => tag.classList.add("visible"),
                            index * 80,
                        );
                    });
                    skillsObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 },
    );
    const skillsContainer = document.getElementById("skillsContainer");
    if (skillsContainer) skillsObserver.observe(skillsContainer);

    gsap.utils.toArray(".parallax-slow").forEach((element) => {
        gsap.to(element, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    });

    gsap.utils.toArray(".parallax-fast").forEach((element) => {
        gsap.to(element, {
            yPercent: -40,
            ease: "none",
            scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    });

    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = "!<>-_\\/[]{}—=+*^?#________";
            this.update = this.update.bind(this);
        }
        setText(newText) {
            const oldText = this.el.innerText;
            const length = Math.max(oldText.length, newText.length);
            const promise = new Promise((resolve) => (this.resolve = resolve));
            this.queue = [];
            for (let i = 0; i < length; i++) {
                const from = oldText[i] || "";
                const to = newText[i] || "";
                const start = Math.floor(Math.random() * 40);
                const end = start + Math.floor(Math.random() * 40);
                this.queue.push({ from, to, start, end });
            }
            cancelAnimationFrame(this.frameRequest);
            this.frame = 0;
            this.update();
            return promise;
        }
        update() {
            let output = "";
            let complete = 0;
            for (let i = 0, n = this.queue.length; i < n; i++) {
                let { from, to, start, end, char } = this.queue[i];
                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.randomChar();
                        this.queue[i].char = char;
                    }
                    output += `<span class="text-gray-500">${char}</span>`;
                } else {
                    output += from;
                }
            }
            this.el.innerHTML = output;
            if (complete === this.queue.length) {
                this.resolve();
            } else {
                this.frameRequest = requestAnimationFrame(this.update);
                this.frame++;
            }
        }
        randomChar() {
            return this.chars[Math.floor(Math.random() * this.chars.length)];
        }
    }

    const scrambleEl = document.querySelector(".scramble-text");
    if (scrambleEl) {
        const fx = new TextScramble(scrambleEl);
        const phrases = [
            "hello@mar1rk18@gmail.com",
            "let's connect →",
            "hello@mar1rk18@gmail.com    ",
        ];
        scrambleEl.addEventListener("mouseenter", () => {
            fx.setText(phrases[1]).then(() => {
                setTimeout(() => fx.setText(phrases[2]), 2000);
            });
        });
    }

    // About photo: fade out fast when it leaves the viewport
    const aboutPhoto = document.getElementById("aboutPhoto");
    if (aboutPhoto) {
        const photoObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    aboutPhoto.style.transition =
                        "opacity 0.6s ease, transform 0.6s ease";
                    aboutPhoto.style.opacity = "1";
                    aboutPhoto.style.transform = "translateY(0)";
                } else {
                    aboutPhoto.style.transition =
                        "opacity 0.15s ease, transform 0.15s ease";
                    aboutPhoto.style.opacity = "0";
                    aboutPhoto.style.transform = "translateY(-20px)";
                }
            },
            { threshold: 0.05 },
        );
        photoObserver.observe(aboutPhoto);
    }
}

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

function openMobileMenu() {
    mobileMenu.classList.remove("translate-x-full");
    document.body.style.overflow = "hidden";
}
function closeMobileMenu() {
    mobileMenu.classList.add("translate-x-full");
    document.body.style.overflow = "";
}
function addTapListener(el, fn) {
    let tapped = false;
    el.addEventListener(
        "touchend",
        (e) => {
            e.preventDefault();
            if (!tapped) {
                tapped = true;
                fn();
                setTimeout(() => {
                    tapped = false;
                }, 400);
            }
        },
        { passive: false },
    );
    el.addEventListener("click", fn);
}

addTapListener(menuBtn, openMobileMenu);
addTapListener(closeMenu, closeMobileMenu);

mobileLinks.forEach((link) => {
    const href = link.getAttribute("href");
    function handleMobileLink(e) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
        setTimeout(() => {
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 350);
    }
    link.addEventListener(
        "touchend",
        (e) => {
            e.preventDefault();
            handleMobileLink(e);
        },
        { passive: false },
    );
    link.addEventListener("click", handleMobileLink);
});

// Smooth scroll for anchor links
document
    .querySelectorAll('a[href^="#"]:not(.mobile-link)')
    .forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const href = this.getAttribute("href");
            if (href === "#") return;
            const pageTransition = document.getElementById("pageTransition");
            gsap.to(pageTransition, {
                scaleY: 1,
                duration: 0.4,
                ease: "power4.inOut",
                onComplete: () => {
                    const target = document.querySelector(href);
                    if (target) target.scrollIntoView({ behavior: "auto" });
                    gsap.to(pageTransition, {
                        scaleY: 0,
                        duration: 0.4,
                        ease: "power4.inOut",
                        delay: 0.1,
                    });
                },
            });
        });
    });

// Grain parallax
gsap.to(".grain", {
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
    },
    y: 100,
});

// ── Particle Network ──────────────────────────────────────────
(function () {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W,
        H,
        particles,
        mouse = { x: -9999, y: -9999 };
    const COUNT = window.innerWidth < 768 ? 40 : 120;
    const MAX_DIST = 140;
    const MOUSE_DIST = 120;
    const MOUSE_FORCE = 2.5;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    function Particle() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 0.5;
    }
    Particle.prototype.update = function () {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_DIST && dist > 0) {
            const force = ((MOUSE_DIST - dist) / MOUSE_DIST) * MOUSE_FORCE;
            this.vx += (dx / dist) * force * 0.05;
            this.vy += (dy / dist) * force * 0.05;
        }
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 1.2) {
            this.vx *= 0.95;
            this.vy *= 0.95;
        }
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0) {
            this.x = 0;
            this.vx *= -1;
        }
        if (this.x > W) {
            this.x = W;
            this.vx *= -1;
        }
        if (this.y < 0) {
            this.y = 0;
            this.vy *= -1;
        }
        if (this.y > H) {
            this.y = H;
            this.vy *= -1;
        }
    };
    function init() {
        resize();
        particles = Array.from({ length: COUNT }, () => new Particle());
    }
    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.25;
                    ctx.strokeStyle = "rgba(250,250,250," + alpha + ")";
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        particles.forEach((p) => {
            p.update();
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(250,250,250,0.55)";
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    window.addEventListener("mouseleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });
    init();
    draw();
})();
// ── End Particle Network ───────────────────────────────────────

// ── AI Chat Widget ────────────────────────────────────────────
(function () {
    const fab = document.getElementById("aiFab");
    const chatWindow = document.getElementById("aiChatWindow");
    const closeBtn = document.getElementById("aiCloseBtn");
    const messages = document.getElementById("aiMessages");
    const input = document.getElementById("aiInput");
    const sendBtn = document.getElementById("aiSendBtn");
    const suggestBox = document.getElementById("aiSuggestions");
    let isOpen = false;

    const KB = [
        {
            patterns: [
                "hello",
                "hi",
                "hey",
                "sup",
                "yo",
                "hola",
                "howdy",
                "greet",
            ],
            replies: [
                "Hey! What's up? I'm the AI assistant on Aexus Dev's portfolio. Ask me anything — skills, projects, availability, whatever you're curious about.",
                "Hi there! Happy to help. You can ask me about what Aexus does, what he's built, or how to get in touch.",
                "Hey! Go ahead and ask me something — I know quite a bit about Aexus Dev.",
            ],
        },
        {
            patterns: [
                "who are you",
                "what are you",
                "who is this",
                "about you",
                "yourself",
            ],
            replies: [
                "I'm Aexus AI — a built-in assistant on this portfolio. I can tell you about Aexus Dev's skills, projects, background, and how to work with him. What do you want to know?",
                "I'm an AI assistant built into this site. Think of me as Aexus Dev's virtual rep — I know his work, skills, and availability. Ask away!",
            ],
        },
        {
            patterns: [
                "who is aexus",
                "about aexus",
                "introduce",
                "tell me about",
                "background",
                "aexus dev",
            ],
            replies: [
                "Aexus Dev is a Frontend Developer with a passion for building clean, fast, and visually immersive web experiences. He's into Trading, Web3, and Software Development — and doubles as a Computer Repair Technician. Currently open to freelance work.",
                "He's a self-driven frontend dev who loves the intersection of design and code. Outside of building websites, he's into crypto trading, Web3 ecosystems, and fixing computers. Pretty well-rounded honestly.",
            ],
        },
        {
            patterns: [
                "skill",
                "tech",
                "stack",
                "language",
                "code",
                "know",
                "use",
                "tool",
                "figma",
                "javascript",
                "python",
                "tailwind",
            ],
            replies: [
                "His main stack is JavaScript, Python, Java, C++, Tailwind CSS, and Figma. On the frontend he focuses on responsive design, smooth animations, and clean UI. He also uses GSAP for motion work.",
                "Tech-wise: JavaScript, Python, Java, C++, Tailwind CSS, Figma — and he knows his way around GSAP for animations.",
            ],
        },
        {
            patterns: [
                "project",
                "work",
                "built",
                "portfolio",
                "experience",
                "what have you done",
                "show me",
            ],
            replies: [
                "He's worked across four areas: crypto trading platforms, computer repair and IT support, general software development (since 2021!), and Web3 / blockchain gaming projects.",
                "His portfolio covers trading platforms, Web3 gaming, software dev projects going back to 2021, and PC repair work.",
            ],
        },
        {
            patterns: [
                "hire",
                "freelance",
                "available",
                "work together",
                "collab",
                "build",
                "need a dev",
                "need a website",
            ],
            replies: [
                "Yes, he's currently available for freelance! If you have a project in mind — website, web app, whatever — just hit the Contact section and describe what you need.",
                "Open for freelance right now. Drop a message in the Contact section with your project idea and budget if you have one.",
            ],
        },
        {
            patterns: [
                "contact",
                "reach",
                "email",
                "message",
                "get in touch",
                "how to contact",
                "dm",
            ],
            replies: [
                "Best way is the Contact section at the bottom of this page — just fill in your details and message. He checks it regularly.",
                "Scroll to the bottom of the page, there's a contact form. Takes 30 seconds to fill out and he usually replies within a day.",
            ],
        },
        {
            patterns: [
                "web3",
                "blockchain",
                "nft",
                "defi",
                "ethereum",
                "solidity",
                "play to earn",
            ],
            replies: [
                "Web3 is a big interest of his. He's built in the blockchain gaming and play-to-earn space — combining frontend dev skills with crypto ecosystems.",
                "He's been in the Web3 world since 2025, working on blockchain games and P2E projects.",
            ],
        },
        {
            patterns: [
                "trading",
                "crypto",
                "market",
                "finance",
                "bitcoin",
                "investment",
            ],
            replies: [
                "Trading is one of his main interests outside of pure dev work. He's built crypto and market trading platforms and follows markets closely.",
                "He built crypto trading platforms and is genuinely into markets.",
            ],
        },
        {
            patterns: [
                "repair",
                "computer",
                "pc",
                "hardware",
                "fix",
                "laptop",
                "it support",
            ],
            replies: [
                "On top of dev work, he does PC maintenance and computer repair.",
                "He's a certified tech guy in the physical sense too — PC repairs, system diagnostics, hardware troubleshooting.",
            ],
        },
        {
            patterns: [
                "price",
                "cost",
                "rate",
                "charge",
                "how much",
                "budget",
                "quote",
            ],
            replies: [
                "Pricing depends on what you need — scope, complexity, turnaround time. Best to send a message in the Contact section.",
                "No fixed rates listed publicly — send him the details through the Contact section and he'll come back with something fair.",
            ],
        },
        {
            patterns: [
                "time",
                "how long",
                "deadline",
                "timeline",
                "turnaround",
                "when",
            ],
            replies: [
                "Depends on the complexity. A simple landing page might be done in a week. A full site with animations and custom features could take 3–6 weeks.",
                "Simple projects: 1–2 weeks. Medium complexity: 3–4 weeks. Large custom builds: 6+ weeks.",
            ],
        },
        {
            patterns: ["thank", "thanks", "thx", "ty", "appreciate"],
            replies: [
                "No problem! Anything else you want to know?",
                "Of course! Let me know if there's anything else.",
            ],
        },
        {
            patterns: ["bye", "goodbye", "see you", "later", "cya"],
            replies: [
                "Take care! And if you ever want to work with Aexus, you know where the contact form is.",
                "Later! Feel free to come back if you have more questions.",
            ],
        },
        {
            patterns: [
                "nice",
                "cool",
                "great",
                "amazing",
                "love",
                "awesome",
                "wow",
                "sick",
                "fire",
            ],
            replies: [
                "Glad you think so! Anything specific you want to dig into?",
                "Right? Aexus put a lot of thought into this site. Anything else I can tell you?",
            ],
        },
    ];

    const fallbacks = [
        "Hmm, I'm not sure I caught that. Try asking about his skills, projects, availability, or rates.",
        "I didn't quite get that one. You can ask me things like 'what are your skills?' or 'are you available for hire?'",
        "Not sure how to answer that. Maybe try rephrasing? Or just reach out directly through the Contact section.",
    ];

    function getBotReply(text) {
        const lower = text.toLowerCase();
        for (const item of KB) {
            if (item.patterns.some((p) => lower.includes(p))) {
                const pool = item.replies;
                return pool[Math.floor(Math.random() * pool.length)];
            }
        }
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    function addMsg(text, type) {
        const div = document.createElement("div");
        div.className = "ai-msg " + type;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function showTyping() {
        const div = document.createElement("div");
        div.className = "ai-typing";
        div.id = "aiTyping";
        div.innerHTML = "<span></span><span></span><span></span>";
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
    }

    function sendMessage(text) {
        if (!text.trim()) return;
        addMsg(text, "user");
        input.value = "";
        suggestBox.style.display = "none";
        const typing = showTyping();
        setTimeout(() => {
            typing.remove();
            const reply = getBotReply(text);
            addMsg(reply, "bot");
        }, 800);
    }

    suggestBox.querySelectorAll(".ai-suggestion").forEach((btn) => {
        btn.addEventListener("click", () => sendMessage(btn.textContent));
    });

    sendBtn.addEventListener("click", () => sendMessage(input.value));

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendMessage(input.value);
    });

    fab.addEventListener("click", () => {
        isOpen = !isOpen;
        chatWindow.classList.toggle("open", isOpen);
        if (isOpen && messages.children.length === 0) {
            setTimeout(
                () =>
                    addMsg(
                        "Hey! 👋 I'm Aexus AI. Ask me anything about Aexus Dev — skills, projects, availability, or just say hi!",
                        "bot",
                    ),
                300,
            );
        }
    });

    closeBtn.addEventListener("click", () => {
        isOpen = false;
        chatWindow.classList.remove("open");
    });
})();
// ── End AI Chat Widget ─────────────────────────────────────────

// ── Floating Spotify Toggle ────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    const spotifyToggle = document.getElementById("spotifyToggle");
    const spotifyEmbed = document.getElementById("spotifyEmbed");
    const spotifyLabel = document.getElementById("spotifyLabel");

    if (!spotifyToggle || !spotifyEmbed) {
        console.error("Spotify elements not found!");
        return;
    }

    let isOpen = false;

    spotifyToggle.addEventListener("click", () => {
        isOpen = !isOpen;
        spotifyEmbed.classList.toggle("open");
        if (spotifyLabel) {
            spotifyLabel.textContent = isOpen
                ? "Close Playlist"
                : "My Playlist";
        }
    });
});
// ── End Spotify Toggle ─────────────────────────────────────────

// Back to Top Button
window.addEventListener("scroll", function () {
    var btn = document.getElementById("backToTop");
    if (btn) {
        btn.className =
            "back-to-top" + (window.pageYOffset > 500 ? " visible" : "");
    }
});

// Skill Progress Bars — animate when scrolled into view
(function () {
    const fills = document.querySelectorAll(".skill-bar-fill");
    if (!fills.length) return;

    fills.forEach((fill) => {
        const pct = fill.getAttribute("data-width");
        fill.style.setProperty("--skill-width", pct + "%");
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    fills.forEach((fill, i) => {
                        setTimeout(
                            () => fill.classList.add("animated"),
                            i * 80,
                        );
                    });
                    observer.disconnect();
                }
            });
        },
        { threshold: 0.3 },
    );

    const container = document.querySelector(".skill-bars");
    if (container) observer.observe(container);
})();

// ── Carousel ──────────────────────────────────────────────────
function move(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;
    track.scrollBy({
        left: direction * 300,
        behavior: "smooth",
    });
}
// ── End Carousel ──────────────────────────────────────────────

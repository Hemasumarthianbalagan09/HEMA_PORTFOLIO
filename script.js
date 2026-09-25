/* =========================================================
   HEMA SUMARTHI PORTFOLIO JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. SMOOTH NAVIGATION
       ===================================================== */

    const navLinks = document.querySelectorAll(".nav-links a");
    const scrollLinks = document.querySelectorAll(
        '.scroll-down, .hero-buttons a[href^="#"]'
    );

    const allNavigationLinks = [
        ...navLinks,
        ...scrollLinks
    ];

    allNavigationLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const targetSection =
                document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* =====================================================
       2. NAVBAR SCROLL EFFECT
       ===================================================== */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();


    /* =====================================================
       3. ACTIVE NAVIGATION LINK
       ===================================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener(
        "scroll",
        updateActiveNav
    );

    updateActiveNav();


    /* =====================================================
       4. SCROLL REVEAL ANIMATION
       ===================================================== */

    const revealElements = document.querySelectorAll(
        `
        .section-heading,
        .about-content,
        .about-card,
        .skill-card,
        .project-card,
        .contact-box,
        .hero-content,
        .hero-visual
        `
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });


    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(
                            entry.target
                        );
                    }
                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================================
       5. STAGGER SKILL CARDS
       ===================================================== */

    const skillCards =
        document.querySelectorAll(".skill-card");

    skillCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.12}s`;
    });


    /* =====================================================
       6. STAGGER PROJECT CARDS
       ===================================================== */

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.12}s`;
    });


    /* =====================================================
       7. STATS COUNTER ANIMATION
       ===================================================== */

    const stats =
        document.querySelectorAll(".about-stats strong");

    const statsObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const element = entry.target;

                    const text =
                        element.textContent.trim();

                    const numberMatch =
                        text.match(/\d+/);

                    if (!numberMatch) {
                        return;
                    }

                    const target =
                        parseInt(numberMatch[0]);

                    let current = 0;

                    const duration = 900;

                    const steps = 30;

                    const increment =
                        target / steps;

                    const interval =
                        duration / steps;

                    const counter =
                        setInterval(() => {

                            current += increment;

                            if (current >= target) {

                                current = target;

                                clearInterval(
                                    counter
                                );
                            }

                            element.textContent =
                                `${Math.floor(current)
                                .toString()
                                .padStart(2, "0")}+`;

                        }, interval);

                    observer.unobserve(element);
                });
            },
            {
                threshold: 0.7
            }
        );


    stats.forEach(stat => {
        statsObserver.observe(stat);
    });


    /* =====================================================
       8. IMAGE FALLBACK
       ===================================================== */

    const profileImage =
        document.querySelector(
            ".photo-border img"
        );

    if (profileImage) {

        profileImage.addEventListener(
            "error",
            () => {

                profileImage.style.display =
                    "none";

                profileImage.parentElement.style
                    .background =
                    "linear-gradient(135deg, #181024, #251442)";

                profileImage.parentElement
                    .innerHTML =
                    `
                    <div style="
                        width:100%;
                        height:100%;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        color:#c084fc;
                        font-size:70px;
                        font-weight:800;
                    ">
                        H
                    </div>
                    `;
            }
        );
    }


    /* =====================================================
       9. MOUSE PARALLAX EFFECT FOR HERO PHOTO
       ===================================================== */

    const heroVisual =
        document.querySelector(".hero-visual");

    const photoCard =
        document.querySelector(".photo-card");

    if (
        heroVisual &&
        photoCard &&
        window.innerWidth > 800
    ) {

        heroVisual.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateY =
                    ((x - centerX) / centerX) * 4;

                const rotateX =
                    ((centerY - y) / centerY) * 4;

                photoCard.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    `;
            }
        );


        heroVisual.addEventListener(
            "mouseleave",
            () => {

                photoCard.style.transform =
                    "rotate(2deg)";
            }
        );
    }


    /* =====================================================
       10. CONSOLE MESSAGE
       ===================================================== */

    console.log(
        "%c✨ Hema Sumarthi Portfolio",
        "color:#c084fc;font-size:18px;font-weight:bold;"
    );

    console.log(
        "%cAI & Data Science Student",
        "color:#60a5fa;font-size:13px;"
    );

});
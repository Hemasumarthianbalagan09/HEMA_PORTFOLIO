
document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // HTML ELEMENTS
    // =========================================

    const roleText = document.getElementById("roleText");
    const roleButton = document.getElementById("roleButton");

    const heroDescription = document.querySelector(".hero-description");
    const heroBottom = document.querySelector(".hero-bottom span:last-child");

    const aboutSection = document.querySelector(".about-section");
    const analystInterestSection = document.getElementById("analystInterestSection");
    const fullStackSection = document.getElementById("fullStackSection");

    const dataAnalystSection = document.getElementById("dataAnalystSection");
    const educationSection = document.getElementById("education");

    const projectsDescription = document.getElementById("projectsDescription");
    const projectsLabel = document.getElementById("projectsLabel");

    const skillsList = document.getElementById("skillsList");
    const skillsLabel = document.getElementById("skillsLabel");
    const skillsHeading = document.getElementById("skillsHeading");

    const contactHeading = document.getElementById("contactHeading");
    const contactDescription = document.getElementById("contactDescription");
    const contactLabel = document.getElementById("contactLabel");

    const navLinks = document.querySelector(".nav-links");
    const menuToggle = document.querySelector(".menu-toggle");

    const aboutNav = document.querySelector('.nav-links a[href="#about"]');
    const educationNav = document.querySelector('.nav-links a[href="#education"]');

    const projectsNav = document.querySelector('.nav-links a[href="#projects"]');
    const contactNav = document.querySelector('.nav-links a[href="#contact"]');


    // =========================================
    // ROLE INFORMATION
    // =========================================

    const roles = [

        // =====================================
        // FULL STACK DEVELOPER
        // =====================================

        {
            name: "FULL STACK DEVELOPER",

            heroDescription:
                "Passionate about building interactive digital experiences, exploring frontend and backend technologies and transforming creative ideas into practical solutions.",

            heroBottom:
                "BUILD • CREATE • GROW",

            projectsDescription:
                "Exploring my development projects and practical applications.",

            projects: [

                {
                    title: "Family Tree Builder",

                    subtitle: "Data Structures",

                    description:
                        "A project that represents family relationships using tree-based data structures. It helps organise and visualise relationships between family members.",

                    technologies: ["C", "Data Structures", "Trees"]
                },

                {
                    title: "Biometric Authentication System",

                    subtitle: "Java Application",

                    description:
                        "An authentication project exploring biometric identity verification through fingerprint and facial recognition concepts, with a Java-based application and database integration.",

                    technologies: ["Java", "OOP", "Database"]
                },

                {
                    title: "Lexiora – Smart Learning Pen",

                    subtitle: "Assistive Technology",

                    description:
                        "An assistive learning solution designed to support students with Specific Learning Disabilities (SLD). The concept focuses on making learning more accessible through an innovative air-stroke pen and pad.",

                    technologies: ["Assistive Technology", "Innovation", "Hardware"]
                },

                {
                    title: "Radar-Based Human Detection",

                    subtitle: "IoT / Rescue Technology",

                    description:
                        "A rescue-oriented project exploring a non-contact approach to detecting living persons under collapsed structures using radar sensing and supporting sensors.",

                    technologies: ["Radar", "IoT", "Sensors"]
                }

            ],

            skillsLabel: "05 — DEVELOPMENT",

            skillsHeading: "My Development Skills.",

            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "Java",
                "Python",
                "C",
                "OOP",
                "Data Structures",
                "SQL",
                "GitHub",
                "VS Code"
            ],

            contactHeading:
                "Have an idea?<br><em>Let's connect.</em>",

            contactDescription:
                "I'm always interested in learning, collaborating and exploring new development opportunities."

        },


        // =====================================
        // DATA ANALYST
        // =====================================

        {
            name: "DATA ANALYST",

            heroDescription:
                "Interested in exploring data, identifying meaningful patterns and transforming information into valuable insights through analysis and visualisation.",

            heroBottom:
                "ANALYSE • VISUALISE • DISCOVER",

            projectsDescription:
                "Exploring data analysis, visualisation and insight-driven projects.",

            projects: [

                {
                    title: "Course Feedback Outcome Analysis",

                    subtitle: "Data Analysis",

                    description:
                        "A project focused on analysing course feedback data to understand student opinions, identify patterns and evaluate learning outcomes.",

                    technologies: ["Python", "Data Analysis", "Visualisation"]
                },

                {
                    title: "Traffic Control Management System",

                    subtitle: "Data Analysis & Visualisation",

                    description:
                        "A project exploring traffic-related information and analysing data to understand traffic patterns and support better traffic management decisions.",

                    technologies: ["Java", "Data Analysis", "Visualisation"]
                }

            ],

            skillsLabel: "03 — DATA ANALYTICS",

            skillsHeading: "My Data Analytics Skills.",

            skills: [
                "Python",
                "SQL",
                "Excel",
                "Power BI",
                "Data Visualisation",
                "Data Analysis",
                "Data Cleaning",
                "Statistics",
                "Pandas",
                "NumPy"
            ],

            contactHeading:
                "Let's turn data<br><em>into insights.</em>",

            contactDescription:
                "Interested in exploring data, discovering patterns and connecting through new learning opportunities."

        }

    ];


    // =========================================
    // UPDATE PROJECTS
    // =========================================

    function updateProjects(role) {

        const projectItems = document.querySelectorAll(
            ".project-accordion .accordion-item"
        );

        projectItems.forEach((item, index) => {

            const project = role.projects[index];

            if (project) {

                item.style.display = "";

                const title = item.querySelector(".item-title");
                const subtitle = item.querySelector(".item-subtitle");

                const heading = item.querySelector(".accordion-content h3");
                const description = item.querySelector(".accordion-content p");

                const techTags = item.querySelector(".tech-tags");

                if (title) {
                    title.textContent = project.title;
                }

                if (subtitle) {
                    subtitle.textContent = project.subtitle;
                }

                if (heading) {
                    heading.textContent = project.title;
                }

                if (description) {
                    description.textContent = project.description;
                }

                if (techTags) {

                    techTags.innerHTML = "";

                    project.technologies.forEach(technology => {

                        const tag = document.createElement("span");

                        tag.textContent = technology;

                        techTags.appendChild(tag);

                    });

                }

                item.open = false;

            } else {

                item.style.display = "none";
                item.open = false;

            }

        });

    }


    // =========================================
    // UPDATE SKILLS
    // =========================================

    function updateSkills(role) {

        if (!skillsList) return;

        skillsList.innerHTML = "";

        role.skills.forEach(skill => {

            const skillItem = document.createElement("span");

            skillItem.className = "skill-item";

            skillItem.textContent = skill;

            skillsList.appendChild(skillItem);

        });


        if (skillsLabel) {
            skillsLabel.textContent = role.skillsLabel;
        }

        if (skillsHeading) {
            skillsHeading.innerHTML = role.skillsHeading;
        }

    }


    // =========================================
    // UPDATE ROLE
    // =========================================

    function updateRole(role, index) {

        const isDataAnalyst = index === 1;


        // ROLE NAME

        if (roleText) {
            roleText.textContent = role.name;
        }


        // HERO DESCRIPTION

        if (heroDescription) {
            heroDescription.textContent = role.heroDescription;
        }


        // HERO BOTTOM TEXT

        if (heroBottom) {
            heroBottom.textContent = role.heroBottom;
        }


        // THEME SWITCH

        document.body.classList.toggle(
            "analyst-theme",
            isDataAnalyst
        );


        // ABOUT SECTION

        if (aboutSection) {
            aboutSection.style.display = isDataAnalyst ? "none" : "";
        }


        // FULL STACK AREA OF INTEREST

        if (fullStackSection) {
            fullStackSection.style.display = isDataAnalyst ? "none" : "";
        }


        // DATA ANALYST AREA OF INTEREST

        if (analystInterestSection) {
            analystInterestSection.style.display = isDataAnalyst ? "" : "none";
        }


        // OLD DATA ANALYST SECTION - KEEP EXISTING ID

        if (dataAnalystSection) {
            dataAnalystSection.style.display = "none";
        }


        // EDUCATION

        if (educationSection) {
            educationSection.style.display = isDataAnalyst ? "none" : "";
        }


        // PROJECTS SECTION NUMBER

        if (projectsLabel) {

            projectsLabel.textContent = isDataAnalyst
                ? "02 — SELECTED WORK"
                : "04 — SELECTED WORK";

        }


        // SKILLS SECTION NUMBER

        if (skillsLabel) {
            skillsLabel.textContent = role.skillsLabel;
        }


        // CONTACT SECTION NUMBER

        if (contactLabel) {

            contactLabel.textContent = isDataAnalyst
                ? "04 — GET IN TOUCH"
                : "06 — GET IN TOUCH";

        }


        // NAVIGATION LINKS

        if (aboutNav) {

            aboutNav.href = isDataAnalyst
                ? "#analystInterestSection"
                : "#about";

            aboutNav.textContent = isDataAnalyst
                ? "Area of Interest"
                : "About";

        }


        // EDUCATION NAVIGATION

        if (educationNav) {
            educationNav.style.display = isDataAnalyst ? "none" : "";
        }


        // UPDATE PROJECT DESCRIPTION

        if (projectsDescription) {
            projectsDescription.textContent = role.projectsDescription;
        }


        // UPDATE PROJECTS

        updateProjects(role);


        // UPDATE SKILLS

        updateSkills(role);


        // CONTACT HEADING

        if (contactHeading) {
            contactHeading.innerHTML = role.contactHeading;
        }


        // CONTACT DESCRIPTION

        if (contactDescription) {
            contactDescription.textContent = role.contactDescription;
        }


        // ROLE BUTTON TEXT

        if (roleButton) {

            roleButton.textContent = isDataAnalyst
                ? "Explore Full Stack ↗"
                : "Discover another role ↗";

        }


        // CLOSE MOBILE NAVIGATION

        if (navLinks) {
            navLinks.classList.remove("open");
        }

    }


    // =========================================
    // ROLE SWITCH BUTTON
    // =========================================

    let currentRole = 0;


    if (roleButton) {

        roleButton.addEventListener("click", () => {

            currentRole = currentRole === 0 ? 1 : 0;

            updateRole(roles[currentRole], currentRole);

        });

    }


    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("open");

        });

    }


    // =========================================
    // CLOSE NAV WHEN LINK IS CLICKED
    // =========================================

    if (navLinks) {

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

            });

        });

    }


    // =========================================
    // FOOTER YEAR
    // =========================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================================
    // INITIAL ROLE
    // =========================================

    updateRole(roles[0], 0);

});

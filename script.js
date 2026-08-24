/* =========================
   PROJECT DATA
========================= */

const projects = {

    smartHome: {

        title: "Smart Home Automation",

        category: "IoT / Embedded Systems",

        image:
            "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1200&q=85",

        description:
            "An IoT-based smart home automation system developed using ESP32 and multiple sensors. The system can monitor environmental conditions and detect changes around the home.",

        tags: [
            "ESP32",
            "IoT",
            "LM35",
            "DHT11",
            "IR Sensor",
            "LDR",
            "Moisture Sensor"
        ],

        highlights: [
            "ESP32 used as the main controller.",
            "Temperature monitoring using LM35.",
            "Humidity and temperature monitoring using DHT11.",
            "IR sensor used for object/motion detection.",
            "LDR used for light intensity detection.",
            "Moisture sensor used for soil/moisture monitoring."
        ],

        github: "#"
    },


    analogIC: {

        title: "Analog IC Design",

        category: "Analog Electronics / VLSI",

        image:
            "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?auto=format&fit=crop&w=1200&q=85",

        description:
            "A collection of analog circuit design and simulation work involving microphone circuits, current mirrors, high-pass filters and transistor-level analysis.",

        tags: [
            "Xschem",
            "ngspice",
            "Siliwiz",
            "Analog IC",
            "CMOS",
            "Op-Amp"
        ],

        highlights: [
            "Designed and simulated analog circuits.",
            "Worked with transistor-level CMOS circuits.",
            "Designed current mirror circuits.",
            "Designed and analysed high-pass filter circuits.",
            "Performed circuit simulation using ngspice.",
            "Used Xschem for schematic design."
        ],

         github: "https://github.com/CodeWithDebasish/Analog-IC-Design"

    },


    restaurant: {

        title: "Restaurant Recommendation System",

        category: "Machine Learning / Web",

        image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",

        description:
            "A machine-learning based restaurant recommendation application developed using Python and Streamlit. The application processes restaurant data and provides recommendations through an interactive web interface.",

        tags: [
            "Python",
            "Machine Learning",
            "Pandas",
            "NumPy",
            "Streamlit",
            "Data Analysis"
        ],

        highlights: [
            "Restaurant dataset preprocessing.",
            "Feature engineering and data cleaning.",
            "Machine-learning based recommendation logic.",
            "Interactive Streamlit interface.",
            "Python-based data processing.",
            "Designed for easy restaurant discovery."
        ],

        github: "#"
    }

};


/* =========================
   OPEN PROJECT
========================= */

function openProject(projectId) {

    const project = projects[projectId];

    if (!project) return;

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalCategory").textContent =
        project.category;

    document.getElementById("modalDescription").textContent =
        project.description;

    document.getElementById("modalImage").src =
        project.image;

    document.getElementById("githubButton").href =
        project.github;


    /* Tags */

    const tagsContainer =
        document.getElementById("modalTags");

    tagsContainer.innerHTML = "";

    project.tags.forEach(tag => {

        const span = document.createElement("span");

        span.textContent = tag;

        tagsContainer.appendChild(span);

    });


    /* Highlights */

    const highlightsContainer =
        document.getElementById("modalHighlights");

    highlightsContainer.innerHTML = "";

    project.highlights.forEach(highlight => {

        const li = document.createElement("li");

        li.textContent = highlight;

        highlightsContainer.appendChild(li);

    });


    /* Show modal */

    document
        .getElementById("projectModal")
        .classList.add("active");

    document.body.style.overflow = "hidden";
}


/* =========================
   CLOSE PROJECT
========================= */

function closeProject() {

    document
        .getElementById("projectModal")
        .classList.remove("active");

    document.body.style.overflow = "auto";
}


/* =========================
   CLOSE WHEN CLICKING
   OUTSIDE MODAL
========================= */

document
    .getElementById("projectModal")
    .addEventListener("click", function (event) {

        if (event.target === this) {
            closeProject();
        }

    });


/* =========================
   ESC KEY
========================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeProject();
    }

});

/* =========================================================
   GLOWING GLITTER CROSSHAIR CURSOR
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* -----------------------------------------------------
       CREATE CURSOR
    ----------------------------------------------------- */

    const cursor = document.createElement("div");

    cursor.id = "magicCursor";

    document.body.appendChild(cursor);


    /* -----------------------------------------------------
       CREATE CENTER DOT
    ----------------------------------------------------- */

    const center = document.createElement("div");

    center.id = "magicCursorCenter";

    document.body.appendChild(center);


    /* -----------------------------------------------------
       CREATE LARGE GLOW
    ----------------------------------------------------- */

    const glow = document.createElement("div");

    glow.id = "magicGlow";

    document.body.appendChild(glow);


    /* -----------------------------------------------------
       MOUSE VARIABLES
    ----------------------------------------------------- */

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;


    /* -----------------------------------------------------
       MOUSE MOVE
    ----------------------------------------------------- */

    document.addEventListener("mousemove", function (event) {

        mouseX = event.clientX;
        mouseY = event.clientY;


        /* Crosshair */

        cursor.style.left =
            mouseX + "px";

        cursor.style.top =
            mouseY + "px";


        /* Center dot */

        center.style.left =
            mouseX + "px";

        center.style.top =
            mouseY + "px";


        /* Create glitter */

        createMagicSpark(
            mouseX,
            mouseY
        );

    });


    /* -----------------------------------------------------
       SMOOTH GLOW
    ----------------------------------------------------- */

    function animateGlow() {

        glowX +=
            (mouseX - glowX) * 0.10;

        glowY +=
            (mouseY - glowY) * 0.10;


        glow.style.left =
            glowX + "px";

        glow.style.top =
            glowY + "px";


        requestAnimationFrame(
            animateGlow
        );
    }


    animateGlow();


    /* -----------------------------------------------------
       GLITTER PARTICLES
    ----------------------------------------------------- */

    let sparkCounter = 0;


    function createMagicSpark(x, y) {

        sparkCounter++;


        /*
         Create one spark every
         few mouse movements.
        */

        if (sparkCounter % 3 !== 0) {
            return;
        }


        const spark =
            document.createElement("div");


        spark.className =
            "magicSpark";


        /* Random movement */

        const randomX =
            (Math.random() - 0.5) * 70;

        const randomY =
            (Math.random() - 0.5) * 70;


        spark.style.left =
            x + "px";

        spark.style.top =
            y + "px";


        spark.style.setProperty(
            "--spark-x",
            randomX + "px"
        );


        spark.style.setProperty(
            "--spark-y",
            randomY + "px"
        );


        document.body.appendChild(
            spark
        );


        /* Remove spark */

        setTimeout(function () {

            spark.remove();

        }, 800);

    }


    /* -----------------------------------------------------
       HOVER EFFECT
    ----------------------------------------------------- */

    const clickableElements =
        document.querySelectorAll(
            "a, button, .card, .project-card"
        );


    clickableElements.forEach(
        function (element) {

            element.addEventListener(
                "mouseenter",
                function () {

                    cursor.classList.add(
                        "magicHover"
                    );

                    glow.classList.add(
                        "magicHover"
                    );

                }
            );


            element.addEventListener(
                "mouseleave",
                function () {

                    cursor.classList.remove(
                        "magicHover"
                    );

                    glow.classList.remove(
                        "magicHover"
                    );

                }
            );

        }
    );

});
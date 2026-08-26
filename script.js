/* =====================================================
                    MOBILE MENU
===================================================== */

const menuButton =
    document.querySelector(".menu-button");

const navigation =
    document.querySelector(".navbar nav");


menuButton.addEventListener("click", () => {

    navigation.classList.toggle("mobile-open");

});


document.querySelectorAll(".navbar nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("mobile-open");

        });

    });



/* =====================================================
                    MOUSE LIGHT
===================================================== */

const mouseLight =
    document.querySelector(".mouse-light");


document.addEventListener("mousemove", (event) => {

    mouseLight.style.left =
        `${event.clientX}px`;

    mouseLight.style.top =
        `${event.clientY}px`;

});



/* =====================================================
                    HERO PARALLAX
===================================================== */

const aiScene =
    document.querySelector(".ai-scene");


document.addEventListener("mousemove", (event) => {

    if (window.innerWidth < 900) return;


    const x =
        (window.innerWidth / 2 - event.clientX) / 80;


    const y =
        (window.innerHeight / 2 - event.clientY) / 80;


    aiScene.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});



/* =====================================================
                  ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll("section[id]");


const navLinks =
    document.querySelectorAll(".navbar nav a");


window.addEventListener("scroll", () => {

    let current = "home";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 200;


        if (window.scrollY >= sectionTop) {

            current = section.id;

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});



/* =====================================================
                 PROJECT CARD PARALLAX
===================================================== */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach(card => {


    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 900) return;


        const rect =
            card.getBoundingClientRect();


        const x =
            event.clientX - rect.left;


        const y =
            event.clientY - rect.top;


        const centerX =
            rect.width / 2;


        const centerY =
            rect.height / 2;


        const rotateX =
            ((y - centerY) / centerY) * -2;


        const rotateY =
            ((x - centerX) / centerX) * 2;


        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-7px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});



/* =====================================================
                    CONTACT PARALLAX
===================================================== */

const contact =
    document.querySelector(".contact-3d");


document.addEventListener("mousemove", (event) => {

    if (window.innerWidth < 900) return;


    const rect =
        contact.getBoundingClientRect();


    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {

        return;

    }


    const x =
        (event.clientX - rect.left) /
        rect.width -
        0.5;


    const y =
        (event.clientY - rect.top) /
        rect.height -
        0.5;


    const core =
        document.querySelector(".contact-core");


    core.style.transform =
        `translate(
            ${x * 25}px,
            ${y * 25}px
        )`;

});



/* =====================================================
                    FOOTER YEAR
===================================================== */

document.getElementById("year")
    .textContent =
    new Date().getFullYear();
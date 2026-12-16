
// ==================================
// MOBILE NAVIGATION
// ==================================

const navLinks = document.querySelectorAll(".nav-links a");
const navbar = document.querySelector(".navbar");

// Close navigation after clicking a section link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


// ==================================
// SMOOTH SCROLLING
// ==================================

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


// ==================================
// ACTIVE NAVIGATION ON SCROLL
// ==================================

const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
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


// ==================================
// FOOTER YEAR
// ==================================

const footer = document.querySelector("footer");

if (footer) {
    const year = new Date().getFullYear();

    footer.innerHTML = `
        <p>&copy; ${year} M. Umair. All Rights Reserved.</p>
    `;
}


// ==================================
// WELCOME MESSAGE
// ==================================

console.log("Welcome to M. Umair's E-Portfolio!");
console.log("Website loaded successfully.");


// ==================================
// SCROLL TO TOP
// ==================================

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});

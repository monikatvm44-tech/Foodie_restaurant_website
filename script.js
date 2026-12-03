
// ===============================
// 1. NAVBAR ACTIVE LINK
// ===============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

        // Close mobile navbar after clicking
        const navbar = document.querySelector("#links");
        const bsCollapse = bootstrap.Collapse.getInstance(navbar);

        if (bsCollapse && window.innerWidth < 768) {
            bsCollapse.hide();
        }
    });
});


// ===============================
// 2. HEART BUTTON
// ===============================

const heartButtons = document.querySelectorAll(".heart");

heartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const icon = this.querySelector("i");

        icon.classList.toggle("bi-heart");
        icon.classList.toggle("bi-heart-fill");

        this.classList.toggle("liked");

    });

});


// ===============================
// 3. SMOOTH SCROLLING
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// ===============================
// 4. SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".hero, .popular, .dishes, .section, .culinary, .footer"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===============================
// 5. BACK TO TOP BUTTON
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = '<i class="bi bi-arrow-up"></i>';
topButton.classList.add("back-to-top");

topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topButton.classList.add("show-top");
    } else {
        topButton.classList.remove("show-top");
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

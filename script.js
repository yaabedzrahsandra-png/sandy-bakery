
// Feature 1: Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function() {
        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

// Feature 2: Contact form validation
const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (name.length < 2 || !email.includes("@") || message.length < 10) {
            document.querySelector("#feedback").textContent =
                "Please enter valid details in all fields.";
            return;
        }

        document.querySelector("#feedback").textContent =
            "Thank you! Your message has been validated.";

        form.reset();
    });
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name && email && subject && message) {
        document.getElementById("successMessage").classList.remove("hidden");
        this.reset();

        setTimeout(() => {
            document.getElementById("successMessage").classList.add("hidden");
        }, 3000);
    }
});

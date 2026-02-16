document.addEventListener("DOMContentLoaded", function() {

    const searchInput = document.getElementById("search");
    const cards = document.querySelectorAll(".card");
    const buttons = document.querySelectorAll(".details-btn");
    const form = document.getElementById("contactForm");
    const themeToggle = document.getElementById("themeToggle");

    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const closeModal = document.getElementById("closeModal");
    const images = document.querySelectorAll(".house-img");

    // SEARCH
    searchInput.addEventListener("keyup", function() {
        let value = searchInput.value.toLowerCase();

        cards.forEach(card => {
            card.style.display =
                card.innerText.toLowerCase().includes(value)
                ? "block" : "none";
        });
    });

    // VIEW DETAILS
    buttons.forEach(button => {
        button.addEventListener("click", function() {
            let houseName = this.parentElement.querySelector("h3").innerText;
            alert("You selected: " + houseName);
        });
    });

    // FORM VALIDATION
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

      if (name === "" || email === "" || message === "" || number=== "") {
            alert("Please fill all fields!");
        } else {
            alert("Message sent successfully!");
            form.reset();
        }
    });

    // DARK MODE
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark");
    });

    // IMAGE MODAL
    images.forEach(img => {
        img.addEventListener("click", function() {
            modal.style.display = "flex";
            modalImg.src = this.src;
        });
    });

    closeModal.addEventListener("click", function() {
        modal.style.display = "none";
    });

});
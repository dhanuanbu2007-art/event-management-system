// Welcome message when the page loads
window.onload = function () {
    alert("Welcome to Prathyusha Engineering College Event Management System");
};

// Function for Register Now button
function registerNow() {
    window.location.href = "home.html";
}

// Add hover effect to event cards
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseover", function () {
            card.style.transform = "scale(1.05)";
            card.style.transition = "0.3s";
            card.style.boxShadow = "0px 10px 20px rgba(0,0,0,0.4)";
        });

        card.addEventListener("mouseout", function () {
            card.style.transform = "scale(1)";
            card.style.boxShadow = "none";
        });

    });

});
// Scroll to products section
document.getElementById("viewBtn").addEventListener("click", function () {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// WhatsApp Order System
function order(product) {
    let phone = "263772671304"; // WhatsApp format (no + or spaces)
    let message = "Hello Edys Brands, I want to order: " + product;

    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}
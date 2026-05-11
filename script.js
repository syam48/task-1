function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// Form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;

    if (!email.includes("@")) {
        alert("Enter valid email!");
        return;
    }

    alert("Message Sent Successfully!");
});
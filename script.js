// Set current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight active nav link based on current page
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((item) => {
  const href = item.getAttribute("href");
  if (href === currentPage) {
    item.classList.add("active");
  }
});

// EmailJS contact form handler (runs on contact.html)
const contactForm = document.getElementById("contact-form");
if (contactForm && typeof emailjs !== "undefined") {
  emailjs.init({
    publicKey: "fGe5MQSirceFzx6ov",
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const timeInput = document.getElementById("contact-time");
    if (timeInput) {
      timeInput.value = new Date().toLocaleString();
    }

    emailjs
      .sendForm("service_6gpffkd", "template_8p9qof6", this)
      .then(() => {
        alert("Message sent successfully!");
        this.reset();
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message. Please try again.");
      });
  });
}

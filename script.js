// CEK JS TERHUBUNG
console.log("JS aktif");

// HERO muncul saat load
window.addEventListener("load", () => {
    document.querySelectorAll(".hero-text h1, .hero-text p, .hero-btn")
        .forEach(el => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        });
});

// Glow judul
const heroTitle = document.getElementById("hero-title");
setInterval(() => {
    heroTitle.classList.toggle("glow");
}, 1200);

// Animasi scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll(".fitur-item, .cta")
    .forEach(el => observer.observe(el));
// Menu aktif sesuai halaman
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

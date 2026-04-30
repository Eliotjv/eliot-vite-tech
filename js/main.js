const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-up").forEach(el => {
    observer.observe(el);
});

const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".main-nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            nav.classList.toggle("active");
            toggle.classList.toggle("active");
        }
    });
}

document.querySelectorAll(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            nav.classList.remove("active");
            toggle.classList.remove("active");
        }
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        nav.classList.remove("active");
        toggle.classList.remove("active");
    }
});
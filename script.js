/* Fade-in on Scroll */
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll("section, .glass").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

/* Dynamic Year */
document.getElementById("year").textContent = new Date().getFullYear();

/* Subtle Mouse Parallax (Hero only) */
const hero = document.querySelector(".hero");

document.addEventListener("mousemove", e => {
    if (!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;

    hero.style.transform = `translate(${x}px, ${y}px)`;
});
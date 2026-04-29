const observerOptions = {
    threshold: 0.12 
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);


document.querySelectorAll('.reveal-data, .reveal-slide, .reveal-scan, .reveal-zoom, .reveal-fade-left').forEach(el => {
    revealOnScroll.observe(el);
});
const observerOptions = {
    threshold: 0.15 
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            
            entry.target.classList.add("active");
            
            
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);


document.querySelectorAll('.reveal-data').forEach(el => {
    revealOnScroll.observe(el);
});



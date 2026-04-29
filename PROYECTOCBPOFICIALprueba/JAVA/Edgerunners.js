window.addEventListener("scroll", () => {
    const secciones = document.querySelectorAll("[data-color]");
    secciones.forEach((seccion) => {
        const posicion = seccion.getBoundingClientRect();
        if (posicion.top < window.innerHeight / 2 && posicion.bottom > window.innerHeight / 2) {
            const nuevoColor = seccion.getAttribute("data-color");
            document.body.style.backgroundColor = nuevoColor;
        }
    });
});

const opciones = { threshold: 0.15 };
const aparecer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, opciones);

document.querySelectorAll('.reveal-data').forEach(el => aparecer.observe(el));


const cuadro = document.getElementById('modalspoiler');
const activador = document.getElementById('puntoactivacion');
let yaaparecio = false;


window.cerrar = function() {
    if (cuadro) {
        cuadro.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

const spoilerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !yaaparecio) {
            cuadro.style.display = 'block';
            document.body.style.overflow = 'hidden'; 
            yaaparecio = true;
        }
    });
});

if (activador) {
    spoilerObserver.observe(activador);
}

window.cerrar = function() {
    const cuadro = document.getElementById('modalspoiler');
    if (cuadro) {
        cuadro.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }
}
window.addEventListener('scroll', revelarTarjetas);

function revelarTarjetas() {
    
    var tarjetas = document.querySelectorAll('.revelar');

    for (var i = 0; i < tarjetas.length; i++) {
        var alturaVentana = window.innerHeight;
        var distanciaTop = tarjetas[i].getBoundingClientRect().top;
        var puntoAparicion = 150;

        if (distanciaTop < alturaVentana - puntoAparicion) {
            tarjetas[i].classList.add('activa');
        } else {
            
        }
    }
}


revelarTarjetas();
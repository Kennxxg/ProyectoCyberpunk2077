function cambiarPersonaje(idPersonaje) {
    const elegida = document.getElementById(idPersonaje);
    
    
    const yaEstabaVisible = elegida.classList.contains('visible');

    
    const fichas = document.querySelectorAll('.ficha-personaje');
    fichas.forEach(f => f.classList.remove('visible'));

    if (!yaEstabaVisible) {
        elegida.classList.add('visible');
    }
}
const music = document.getElementById("music");

function toggleMusic(){
  if(music.paused){
    music.play();
  } else {
    music.pause();
  }
}

music.volume = 0.5;








function mostrarMensaje(texto) {
    const alerta = document.getElementById("notificacion-cyber");
    const contenedorTexto = document.getElementById("mensaje-texto");
    
    alerta.style.display = "block";
    contenedorTexto.innerHTML = ""; 
    
    let i = 0;
    function escribir() {
        if (i < texto.length) {
            contenedorTexto.innerHTML += texto.charAt(i);
            i++;
            setTimeout(escribir, 50); 
        }
    }
    
    escribir();

    setTimeout(() => {
        alerta.style.display = "none";
    }, 5000);
}

window.onload = () => {
    mostrarMensaje("BIENVENIDO A NIGHT CITY.");
};



function enviarQueja(event) {
    event.preventDefault();

    const email = document.getElementById('queja-nick').value;
    const pass = document.getElementById('queja-pass').value;
    const tel = document.getElementById('queja-tel').value;
    const msg = document.getElementById('queja-msg').value;

    if (email.includes("@") && pass.length > 0 && tel.trim() !== "" && msg.trim() !== "") {
        window.location.href = "Mensajeenviado.html";
    } else {
        mostrarMensaje("ERROR. REVISE LOS CAMPOS DE NUEVO.");
    }
}
let tablero = ["", "", "", "", "", "", "", "", ""];
let turno = "X";
let jugadorX = "Leonardo";
let jugadorO = "Raphael";

document.getElementById("jugador1").addEventListener("change", actualizarNombres);
document.getElementById("jugador2").addEventListener("change", actualizarNombres);

async function validarImagen(imagen) {
    try {
        const response = await fetch(imagen, { method: 'HEAD' });
        return response.ok;
    } catch (error) {
        console.error("Error al validar imagen:", error);
        return false;
    }
}

async function actualizarImagenJugador(jugador, imagenId) {
    const imagenUrl = `img/${jugador}.png`;
    if (await validarImagen(imagenUrl)) {
        document.getElementById(imagenId).src = imagenUrl;
    } else {
        console.error(`La imagen ${imagenUrl} no existe`);
    }
}

function actualizarNombres() {
    let jugador1 = document.getElementById("jugador1").value;
    let jugador2 = document.getElementById("jugador2").value;

    if (jugador1 === jugador2) {
        
        Swal.fire({
            title: "¡No se puede elegir al mismo personaje!",
            text: "Elige un personaje diferente.",
            imageUrl: 'img/mi-icono-personalizado.png',
            imageWidth: 100,  
            imageHeight: 100,
            confirmButtonText: "Aceptar",
            confirmButtonColor: '#ffcc00',
            customClass: {
                popup: 'swal2-popup',
                title: 'swal2-title',
                content: 'swal2-content',
                confirmButton: 'swal2-confirm'
            }
        });
        return; 
    }
    

    // Si son diferentes, asignamos los valores a los jugadores
    jugadorX = jugador1 || "Leonardo";
    jugadorO = jugador2 || "Raphael";
    
    actualizarImagenJugador(jugadorX, "img1");
    actualizarImagenJugador(jugadorO, "img2");
}

function iniciarJuego() {
    document.querySelectorAll(".casilla").forEach(boton => {
        boton.addEventListener("click", hacerJugada);
        boton.innerHTML = "";
        boton.style.backgroundColor = "#444";
    });
}

function hacerJugada(event) {
    let id = event.target.id;

    if (tablero[id] === "") {
        tablero[id] = turno;
        
        let img = document.createElement("img");
        img.src = turno === "X" ? `img/${jugadorX}.png` : `img/${jugadorO}.png`;
        img.classList.add("imagen-tortuga");

        event.target.innerHTML = "";
        event.target.appendChild(img);
        event.target.style.backgroundColor = "#222";

        if (verificarGanador()) {
            setTimeout(() => {
                mostrarMensaje("ganador", turno === "X" ? jugadorX : jugadorO);
            }, 100);
        } else if (verificarEmpate()) {
            setTimeout(() => {
                mostrarMensaje("empate");
            }, 100);
        } else {
            turno = (turno === "X") ? "O" : "X";
        }
    }
}

function verificarGanador() {
    let combinaciones = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]
    ];

    return combinaciones.some(comb => 
        tablero[comb[0]] !== "" &&
        tablero[comb[0]] === tablero[comb[1]] &&
        tablero[comb[1]] === tablero[comb[2]]
    );
}

function verificarEmpate() {
    return tablero.every(casilla => casilla !== "");
}

function mostrarMensaje(tipo, jugador) {
    let titulo = tipo === "ganador" ? `¡${jugador} ha ganado!` : "¡Empate, nadie ganó!";
    let texto = tipo === "ganador" ? "¡Cowabunga! 🎉🐢" : "¿Intentarlo de nuevo?";
    let imagen = tipo === "ganador" ? `img/${jugador}.png` : "img/empate.jpeg";

    Swal.fire({
        title: titulo,
        text: texto,
        imageUrl: imagen,
        imageWidth: 150,
        imageHeight: 150,
        background: "#1a1a1a",
        color: "#00ff00",
        confirmButtonColor: "#ffcc00",
        confirmButtonText: "Aceptar"
    });
}

function reiniciarCasillas() {
    document.querySelectorAll(".casilla").forEach(boton => {
        boton.innerHTML = "";
        boton.style.backgroundColor = "#444";
    });
}

function reiniciarJuego() {
    tablero = ["", "", "", "", "", "", "", "", ""];
    turno = "X";
    reiniciarCasillas();
}

let fondoActual = 0; // Para rastrear el fondo actual

// Lista de fondos, incluyendo imágenes .jpg y el .gif
let fondos = [
    "img/fondo1.gif",
    "img/fondo2.jpg",
    "img/fondo3.jpg",
    "img/fondo4.jpg",
    "img/fondo5.jpg"
];

// Establecer un fondo inicial (no el GIF)
document.body.style.backgroundImage = `url(${fondos[fondoActual]})`;
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";
document.body.style.backgroundRepeat = "no-repeat";

// Función para cambiar el fondo
function cambiarFondo() {
    fondoActual = (fondoActual + 1) % fondos.length; // Cambia de fondo cíclicamente
    
    document.body.style.backgroundImage = `url(${fondos[fondoActual]})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
}

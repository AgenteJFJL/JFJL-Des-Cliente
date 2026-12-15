// 0. IMPORTAMOS la clase desde su módulo
import { Servidor } from "./servidor.js";

// 1. Recuperamos los datos y comprobamos que se superó la Sala 2
const nombre = localStorage.getItem("nombre");
const apellido = localStorage.getItem("apellido");
const instituto = localStorage.getItem("instituto");

if (!nombre || localStorage.getItem("sala2") !== "superada") {
    window.location.href = "sala2.html";
}

// 2. Creamos el servidor (objeto de la clase hija)
const servidor = new Servidor("Servidor del instituto", "LEER7305", "la sala de profesores");

// 3. Buscamos los elementos del HTML
const dialogo = document.getElementById("dialogo");
const formularioSesion = document.getElementById("formulario-sesion");
const inputContrasena = document.getElementById("contrasena");
const intentos = document.getElementById("intentos");
const mensajeSesion = document.getElementById("mensaje-sesion");
const btnAbrir = document.getElementById("btn-abrir");
const mensajeFinal = document.getElementById("mensaje-final");
const btnNuevaPartida = document.getElementById("btn-nueva-partida");

// 4. Diálogo inicial
dialogo.textContent = `Última sala, ${nombre}. Ves un ordenador: ${servidor.describir()}. Está bloqueado y la puerta principal de ${instituto} depende de él.`;
intentos.textContent = servidor.intentosRestantes;

// 5. Iniciar sesión
formularioSesion.addEventListener("submit", (event) => {
    event.preventDefault();

    try {
        if (servidor.iniciarSesion(inputContrasena.value)) {
            mensajeSesion.textContent = "✅ Sesión iniciada. Ya puedes abrir la puerta principal.";
            btnAbrir.hidden = false;
        } else {
            mensajeSesion.textContent = "❌ Contraseña incorrecta.";
        }
    } catch (error) {
        mensajeSesion.textContent = error.message;
    }

    intentos.textContent = servidor.intentosRestantes;
});

// 6. Abrir la puerta principal
btnAbrir.addEventListener("click", () => {
    try {
        const resultado = servidor.abrirPuertaPrincipal();
        mensajeFinal.textContent = `${resultado} 🎉 ¡Lo has conseguido, ${nombre} ${apellido}! Has escapado de ${instituto}.`;
        localStorage.setItem("sala3", "superada");
        btnAbrir.hidden = true;
        btnNuevaPartida.hidden = false;
    } catch (error) {
        mensajeFinal.textContent = error.message;
    }
});

// 7. Reiniciar la sala
document.getElementById("btn-reiniciar").addEventListener("click", () => {
    window.location.reload();
});

// 8. Empezar una partida nueva (borramos solo los datos de este juego)
btnNuevaPartida.addEventListener("click", () => {
    ["nombre", "apellido", "instituto", "sala1", "sala2", "sala3"].forEach((clave) => {
        localStorage.removeItem(clave);
    });
    window.location.href = "clay.html";
});
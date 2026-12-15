//obtener los datos ingresados en el primer panel de entrada
const formulario = document.getElementById("formulario-bienvenida");
const inputNombre = document.getElementById("nombre-jugador");
const inputInstituto = document.getElementById("nombre-instituto");
const mensaje = document.getElementById("mensaje");

// al pulsar comenzar
formulario.addEventListener("submit", (event) => {
    event.preventDefault(); // evita que la página se recargue

    try {
        const nombreCompleto = inputNombre.value.trim();
        const instituto = inputInstituto.value.trim();
        const partes = nombreCompleto.split(" ");

        if (partes.length !== 2) {
            throw new Error("Escribe un nombre y un apellido separados por un espacio. Ejemplo: Juan Aguilar");
        }
        if (instituto === "") {
            throw new Error("Escribe el nombre del instituto.");
        }

        // DESESTRUCTURACION
        const [nombre, apellido] = partes;

        // Guardar los valores para usarlos en las salas
        localStorage.setItem("nombre", nombre);
        localStorage.setItem("apellido", apellido);
        localStorage.setItem("instituto", instituto);

        
        // Pasamos a la Sala 1
        window.location.href = "sala1.html";
    } catch (error) {
        // Si algo falla, mostramos el mensaje del error
        mensaje.textContent = error.message;
    }
});
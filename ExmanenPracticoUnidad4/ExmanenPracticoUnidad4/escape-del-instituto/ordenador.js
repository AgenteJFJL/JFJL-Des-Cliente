export class Ordenador {
    // Propiedades privadas: solo se pueden usar dentro de esta clase
    #contrasena;
    #intentos = 0;

    // Propiedad estática: pertenece a la clase, no a cada objeto
    static MAX_INTENTOS = 3;

    constructor(nombre, contrasena) {
        this.nombre = nombre;
        this.#contrasena = Ordenador.normalizar(contrasena);
        this.sesionIniciada = false;
    }

    // Método estático: se llama con Ordenador.normalizar(...)
    static normalizar(texto) {
        return texto.trim().toUpperCase();
    }

    // Método privado: solo lo puede llamar la propia clase
    #coincide(intento) {
        return Ordenador.normalizar(intento) === this.#contrasena;
    }

    // Getter: permite LEER un dato privado sin poder cambiarlo desde fuera
    get intentosRestantes() {
        return Ordenador.MAX_INTENTOS - this.#intentos;
    }

    iniciarSesion(intento) {
        if (this.sesionIniciada) {
            return true;
        }
        if (this.#intentos >= Ordenador.MAX_INTENTOS) {
            throw new Error("🔒 Equipo bloqueado: demasiados intentos. Pulsa 'Reiniciar sala'.");
        }
        this.#intentos++;
        this.sesionIniciada = this.#coincide(intento);
        return this.sesionIniciada;
    }

    describir() {
        return this.nombre;
    }
}
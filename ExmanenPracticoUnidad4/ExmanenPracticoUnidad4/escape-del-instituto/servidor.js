import { Ordenador } from "./ordenador.js";

// Servidor HEREDA de Ordenador: tiene todo lo suyo y añade más cosas
export class Servidor extends Ordenador {
    #puertaAbierta = false;

    constructor(nombre, contrasena, ubicacion) {
        super(nombre, contrasena);      // llama al constructor de Ordenador
        this.ubicacion = ubicacion;
    }

    // Sobrescribe el método del padre y reutiliza su resultado con super
    describir() {
        return `${super.describir()} (situado en ${this.ubicacion})`;
    }

    abrirPuertaPrincipal() {
        if (!this.sesionIniciada) {
            throw new Error("Primero tienes que iniciar sesión.");
        }
        if (this.#puertaAbierta) {
            return "La puerta principal ya estaba abierta.";
        }
        this.#puertaAbierta = true;
        return "La puerta principal se abre con un chirrido... 🚪";
    }
}
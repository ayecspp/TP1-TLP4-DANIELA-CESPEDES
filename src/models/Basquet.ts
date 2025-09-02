import { Deporte } from "./Deporte.js";
import { Equipo } from "./Equipo.js";

export class Basquet extends Deporte {
  constructor() {
    super("Básquet", 5);
  }

  public validar(equipo: Equipo): boolean {
    const totalJugadores = equipo.cantidad;

    if (totalJugadores === 0) {
      console.log(`El equipo "${equipo.nombre}" no tiene jugadores disponibles`);
      return false;
    }

    if (totalJugadores > this.maxPorEquipo) {
      console.log(
        `El equipo "${equipo.nombre}" cuenta con ${totalJugadores} jugadores. El máximo permitido para ${this.nombre} es ${this.maxPorEquipo}`
      );
      return false;
    }

    console.log(
      `El equipo "${equipo.nombre}" está apto para competir en ${this.nombre} (${totalJugadores}/${this.maxPorEquipo} jugadores)`
    );
    return true;
  }
}

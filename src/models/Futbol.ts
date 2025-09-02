import { Deporte } from "./Deporte.js";
import { Equipo } from "./Equipo.js";

export class Futbol extends Deporte {
  constructor() {
    super("Fútbol", 11);
  }

  public validar(equipo: Equipo): boolean {
    const totalJugadores = equipo.cantidad;

    if (totalJugadores === 0) {
      console.log(`El equipo "${equipo.nombre}" no tiene jugadores asignados`);
      return false;
    }

    if (totalJugadores > this.maxPorEquipo) {
      console.log(
        `El equipo "${equipo.nombre}" cuenta con ${totalJugadores} jugadores. El máximo permitido para ${this.nombre} es ${this.maxPorEquipo}`
      );
      return false;
    }

    console.log(
      `El equipo "${equipo.nombre}" está listo para competir en ${this.nombre} (${totalJugadores}/${this.maxPorEquipo} jugadores)`
    );
    return true;
  }
}


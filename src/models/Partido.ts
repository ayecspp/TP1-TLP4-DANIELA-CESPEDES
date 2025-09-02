import type { IIdentificable } from "../interfaces/IIdentificable.js";
import { Equipo } from "./Equipo.js";
import { Deporte } from "./Deporte.js";
import { Marcador } from "./Marcador.js";

export class Partido implements IIdentificable {
  public readonly id: string;
  private equipoLocal: Equipo;
  private equipoVisitante: Equipo;
  private disciplina: Deporte;
  private marcadorFinal?: Marcador;

  constructor(id: string, equipoLocal: Equipo, equipoVisitante: Equipo, disciplina: Deporte) {
    if (equipoLocal.id === equipoVisitante.id) {
      throw new Error("Un equipo no puede jugar contra sí mismo");
    }
    this.id = id;
    this.equipoLocal = equipoLocal;
    this.equipoVisitante = equipoVisitante;
    this.disciplina = disciplina;
  }

  public get marcador(): Marcador | undefined {
    return this.marcadorFinal;
  }

  public get jugado(): boolean {
    return this.marcadorFinal !== undefined;
  }

  public jugar(puntosLocal: number, puntosVisitante: number): boolean {
    if (this.jugado) {
      throw new Error("Este partido ya tiene un marcador asignado");
    }

    if (!this.disciplina.validar(this.equipoLocal) || !this.disciplina.validar(this.equipoVisitante)) {
      console.log(`No se puede jugar el partido: equipos no válidos en ${this.disciplina.nombre}`);
      return false;
    }

    if (puntosLocal < 0 || puntosVisitante < 0) {
      throw new Error("Los puntos no pueden ser negativos");
    }

    this.marcadorFinal = new Marcador(puntosLocal, puntosVisitante);
    console.log(`Partido finalizado: ${this.toString()}`);
    return true;
  }

  public toString(): string {
    const detalle = this.marcadorFinal
      ? `Marcador: ${this.marcadorFinal.mostrarMarcador()}`
      : "Pendiente de jugar";
    return `${this.equipoLocal.nombre} vs ${this.equipoVisitante.nombre} [${this.disciplina.nombre}] - ${detalle}`;
  }
}

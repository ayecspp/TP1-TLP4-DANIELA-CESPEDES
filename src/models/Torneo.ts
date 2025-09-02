import type { IIdentificable } from "../interfaces/IIdentificable.js";
import { Partido } from "./Partido.js";

export class Torneo implements IIdentificable {
  public readonly id: string;
  public nombre: string;
  private listaPartidos: Partido[] = [];

  constructor(id: string, nombre: string) {
    this.id = id;
    this.nombre = nombre;
  }

  get totalPartidos(): number {
    return this.listaPartidos.length;
  }

  public programarPartido(partido: Partido): void {
    const existe = this.listaPartidos.some((p) => p.id === partido.id);
    if (existe) {
      throw new Error(`El partido con id ${partido.id} ya está registrado en este torneo`);
    }
    this.listaPartidos.push(partido);
    console.log(`Se agregó un nuevo partido en ${this.nombre}: ${partido.toString()}`);
  }

  public obtenerPartidoPorId(id: string): Partido | undefined {
    return this.listaPartidos.find((p) => p.id === id);
  }

  public listarPartidos(): string[] {
    if (this.listaPartidos.length === 0) {
      return ["No se han programado partidos todavía"];
    }
    return this.listaPartidos.map((p, i) => `${i + 1}. ${p.toString()}`);
  }

  public partidosFinalizados(): Partido[] {
    return this.listaPartidos.filter((p) => p.jugado);
  }
  
  public partidosPendientes(): Partido[] {
    return this.listaPartidos.filter((p) => !p.jugado);
  }

  public toString(): string {
    const jugados = this.partidosFinalizados().length;
    const pendientes = this.partidosPendientes().length;
    return `Torneo "${this.nombre}" - ${jugados} finalizados, ${pendientes} por jugar`;
  }
}


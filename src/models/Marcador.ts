export class Marcador {
  private puntosLocal: number;
  private puntosVisitante: number;

  constructor(puntosLocal: number, puntosVisitante: number) {
    this.puntosLocal = puntosLocal;
    this.puntosVisitante = puntosVisitante;
  }

  public definirGanador(): "local" | "visitante" | "empate" {
    if (this.puntosLocal > this.puntosVisitante) return "local";
    if (this.puntosVisitante > this.puntosLocal) return "visitante";
    return "empate";
  }

  public mostrarMarcador(): string {
    return `${this.puntosLocal} | ${this.puntosVisitante}`;
  }
}

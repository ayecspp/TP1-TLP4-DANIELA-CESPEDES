import { Jugador } from "./models/Jugador.js";
import { Equipo } from "./models/Equipo.js";
import { Futbol } from "./models/Futbol.js";
import { Basquet } from "./models/Basquet.js";
import { Partido } from "./models/Partido.js";
import { Torneo } from "./models/Torneo.js";
import { Deporte } from "./models/Deporte.js";

function main(): void {
  console.log("=== DEMO TORNEOS ===\n");

  try {
    const futbolistas = [
      new Jugador("f1", "Martín Gómez", 27, "Delantero"),
      new Jugador("f2", "Diego Ramírez", 30, "Mediocampista"),
      new Jugador("f3", "Lucas Fernández", 24, "Extremo"),
      new Jugador("f4", "Hernán Silva", 29, "Delantero"),
      new Jugador("f5", "Pablo Medina", 22, "Delantero"),
      new Jugador("f6", "Cristian Duarte", 28, "Defensor"),
      new Jugador("f7", "Javier Torres", 31, "Defensor"),
      new Jugador("f8", "Sergio Cabrera", 26, "Mediocampista"),
      new Jugador("f9", "Andrés López", 25, "Extremo"),
      new Jugador("f10", "Nicolás Vega", 33, "Delantero"),
      new Jugador("f11", "Matías Ruiz", 29, "Arquero"),
    ];

    const basquetbolistas = [
      new Jugador("b1", "Tomás Castillo", 28, "Base"),
      new Jugador("b2", "Federico Acuña", 30, "Escolta"),
      new Jugador("b3", "Ignacio Herrera", 26, "Alero"),
      new Jugador("b4", "Gabriel Molina", 27, "Ala-Pívot"),
      new Jugador("b5", "Rodrigo Ríos", 24, "Pívot"),
      new Jugador("b6", "Santiago Núñez", 29, "Alero"),
    ];

    const clubNorte = new Equipo("eq1", "Club Deportivo Norte");
    const clubSur = new Equipo("eq2", "Atlético del Sur");

    futbolistas.slice(0, 6).forEach((j) => clubNorte.agregarJugador(j!));
    futbolistas.slice(6).forEach((j) => clubSur.agregarJugador(j!));

    console.log(`${clubNorte.toString()}: ${clubNorte.listarIntegrantes().join(", ")}`);
    console.log(`${clubSur.toString()}: ${clubSur.listarIntegrantes().join(", ")}`);

    const clubEstrella = new Equipo("eq3", "Estrella Basket Club");
    const clubRayo = new Equipo("eq4", "Rayo Dorado");

    basquetbolistas.slice(0, 3).forEach((j) => clubEstrella.agregarJugador(j!));
    basquetbolistas.slice(3).forEach((j) => clubRayo.agregarJugador(j!));

    console.log(`${clubEstrella.toString()}: ${clubEstrella.listarIntegrantes().join(", ")}`);
    console.log(`${clubRayo.toString()}: ${clubRayo.listarIntegrantes().join(", ")}`);

    const deporteFutbol = new Futbol();
    const deporteBasquet = new Basquet();
    const deportes: Deporte[] = [deporteFutbol, deporteBasquet];
    const equipos = [clubNorte, clubSur, clubEstrella, clubRayo];

    deportes.forEach((dep) => {
      console.log(`\nValidaciones para ${dep.nombre}`);
      equipos.forEach((eq) => dep.validar(eq));
    });

    const campeonato = new Torneo("t1", "Copa Internacional de Clubes");
    const partido1 = new Partido("p1", clubNorte, clubSur, deporteFutbol);
    const partido2 = new Partido("p2", clubEstrella, clubRayo, deporteBasquet);

    campeonato.programarPartido(partido1);
    campeonato.programarPartido(partido2);

    console.log(`\n${campeonato.toString()}`);
    campeonato.listarPartidos().forEach((p) => console.log(`  ${p}`));

    console.log("\nResultados de los partidos:");
    partido1.jugar(3, 2);
    partido2.jugar(95, 88);

    console.log(`\n${campeonato.toString()}`);
    campeonato.listarPartidos().forEach((p) => console.log(`  ${p}`));

    try {
      new Partido("p3", clubNorte, clubNorte, deporteFutbol);
    } catch (error) {
      console.log(`Error capturado: ${error}`);
    }

    try {
      clubNorte.agregarJugador(futbolistas[0]);
    } catch (error) {
      console.log(`Error capturado: ${error}`);
    }

    try {
      partido1.jugar(0, 0);
    } catch (error) {
      console.log(`Error capturado: ${error}`);
    }

    const clubInvalido = new Equipo("extra", "Club Sobrecupo");
    for (let i = 0; i < 6; i++) {
      clubInvalido.agregarJugador(new Jugador(`x${i}`, `Jugador Extra ${i}`, 25));
    }
    deporteBasquet.validar(clubInvalido);

    console.log("\nDemostración terminada.");
  } catch (error) {
    console.error("Error en la ejecución:", error);
  }
}

main();

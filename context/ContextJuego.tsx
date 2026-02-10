import { createContext } from "react";
import { Carta } from "../modelos/Carta";
import { Partida } from "../modelos/Partida";

export const ContextJuego = createContext({
    cartas: [] as Carta[],
    estado: 'inicial',
    partidas: [] as Partida[],
    contadorPartidas: 0,
    iniciarJuego: () => {},
    seleccionarCarta: (id: number) => {}
})
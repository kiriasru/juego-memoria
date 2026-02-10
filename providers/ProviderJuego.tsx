import { useEffect, useState, useContext } from "react";
import { Alert } from "react-native";
import { ContextJuego } from "../context/ContextJuego";
import { Plantilla } from "../modelos/Plantilla";
import { Carta } from "../modelos/Carta";
import { Partida } from "../modelos/Partida";

const mazoBase: Carta[] = [
    {id:1, valor: "A", descubierta:false},
    {id:2, valor: "B", descubierta:false},
    {id:3, valor: "C", descubierta:false},
    {id:4, valor: "D", descubierta:false},
    {id:5, valor: "D", descubierta:false},
    {id:6, valor: "C", descubierta:false},
    {id:7, valor: "B", descubierta:false},
    {id:8, valor: "A", descubierta:false},
]

export default function ProviderJuego({children}:Plantilla) {

    const [cartas, setCartas] = useState<Carta[]>([]);
    const [estado, setEstado] = useState<"inicial" | "jugando" | "terminado">('inicial');
    const [seleccion, setSeleccion] = useState<number[]>([]);
    const [partidas, setPartidas] = useState<Partida[]>([]);
    const [contadorPartidas, setContadorPartidas] = useState<number>(0);

    function iniciarJuego() {
        
        if (estado !== "inicial") return;

        setCartas(mazoBase);
        setEstado("jugando")
        setSeleccion([])

    }

    function terminarPartida(resultado:string) {

            const nuevaPartida:Partida = {
                id:contadorPartidas + 1,
                resultado:resultado
            }

            setPartidas([...partidas, nuevaPartida]);
            const nuevoTotal = contadorPartidas + 1;
            setContadorPartidas(nuevoTotal);
            Alert.alert(resultado);

            if (nuevoTotal >= 4) {
                setEstado("terminado");
            }


        }

        function seleccionarCarta(id:number) {

            if (estado !== "jugando") return;

            const cartaActual = cartas.find(carta => carta.id === id);

            if (!cartaActual || cartaActual.descubierta) return;

            const nuevaSeleccion = [...seleccion, id];
            setSeleccion(nuevaSeleccion);

            if (nuevaSeleccion.length === 2) {
                const [id1, id2] = nuevaSeleccion;
                const carta1 = cartas.find(carta => carta.id === id1);
                const carta2 = cartas.find(carta => carta.id === id2);

                if (!carta1 || !carta2) return;

                if (carta1.valor === carta2.valor) {
                    const actualizadas = cartas.map(carta => 
                        carta.id === id1 || carta.id === id2 ? {...carta, descubierta: true} : carta
                    );

                    setCartas(actualizadas);
                    terminarPartida("Ha ganado el juego");

                } else {
                    terminarPartida("Cartas no son iguales");
                }
                setSeleccion([]);
            }

        }

        useEffect(() => {
            setCartas(mazoBase);
        }, [])

        return (
            <ContextJuego.Provider value={{cartas, estado, partidas, contadorPartidas, iniciarJuego, seleccionarCarta}}>
                {children}
            </ContextJuego.Provider>
        )

}   

export function useJuego() {
    return useContext(ContextJuego);
}
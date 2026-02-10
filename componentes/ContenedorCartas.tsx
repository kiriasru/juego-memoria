import { View, Text, StyleSheet } from 'react-native'
import { useJuego } from '../providers/ProviderJuego'
import React from 'react'

export default function ContenedorCartas() {

    const { cartas, estado, seleccionarCarta } = useJuego();

    if (estado === "inicial") return null;

    return (
        <View style={styles.grid}>
            {cartas.map(carta => (
                <View key={carta.id} style={styles.card}>
                    <Text style={styles.textoCard} onPress={() => {
                        if (!carta.descubierta && estado === "jugando") {
                            seleccionarCarta(carta.id);
                        }
                    }}>
                        {carta.descubierta || estado !== "jugando" ? carta.valor : "?"}
                    </Text>
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: "48%",
        height: 110,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#0d0d0d",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
    },
    textoCard: {
        fontSize: 24,
        fontWeight: "bold"
    }
});
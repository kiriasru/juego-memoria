import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import { useJuego } from "../providers/ProviderJuego";

export default function ListadoPartida() {

    const { partidas, contadorPatidas } = useJuego();

    return (
        <View>
            <Text>Listado de partidas. Total: {contadorPatidas}</Text>
            <FlatList
                data={partidas}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                    <View>
                        <Text>{item.id}:{item.resultado}</Text>
                    </View>
                )}
            >

            </FlatList>
        </View>
    );
}
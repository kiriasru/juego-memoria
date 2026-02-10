import { View, Button, StyleSheet } from "react-native";
import { useJuego } from "../providers/ProviderJuego";

export default function BotonInicio() {

    const { iniciarJuego, estado } = useJuego();

    return (
        <View style={styles.container}>
            <Button title="Iniciar Juego" onPress={iniciarJuego} disabled={estado !== "inicial"} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 12,
    }
});
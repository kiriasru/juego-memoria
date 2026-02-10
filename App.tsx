import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import ProviderJuego from './providers/ProviderJuego';
import BotonInicio from './componentes/BotonInicio';
import ContenedorCartas from './componentes/ContenedorCartas';
import ListadoPartida from './componentes/ListadoPartida';


export default function App() {
  return (
    <ProviderJuego>
        <View>
            <BotonInicio />
            <ContenedorCartas />
            <ListadoPartida />
        </View>
    </ProviderJuego>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

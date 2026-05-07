import React from 'react';
import { SafeAreaView, StatusBar, View, Text, FlatList, StyleSheet } from 'react-native';

const paises = [
  { id: 1, pais: "Brasil", capital: "Brasília", bandeira: "🇧🇷" },
  { id: 2, pais: "Argentina", capital: "Buenos Aires", bandeira: "🇦🇷" },
  { id: 3, pais: "Chile", capital: "Santiago", bandeira: "🇨🇱" },
  { id: 4, pais: "Paraguai", capital: "Asunción", bandeira: "🇵🇾" },
  { id: 5, pais: "Uruguai", capital: "Montevideo", bandeira: "🇺🇾" },
  { id: 6, pais: "Estados Unidos", capital: "Washington, D.C.", bandeira: "🇺🇸" },
  { id: 7, pais: "Canadá", capital: "Ottawa", bandeira: "🇨🇦" },
  { id: 8, pais: "México", capital: "Ciudad de México", bandeira: "🇲🇽" },
];

const Cabecalho = () => (
  <View style={styles.cabecalho}>
    <Text style={styles.titulo}>🌎 Países do Mundo</Text>
    <Text style={styles.subtitulo}>Lista de países com suas capitais</Text>
  </View>
);

const Conteudo = () => {
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.bandeira}>{item.bandeira}</Text>
      <View style={styles.textosContainer}>
        <Text style={styles.paisNome}>{item.pais}</Text>
        <Text style={styles.capitalNome}>Capital: {item.capital}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={paises}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.listaContainer}
    />
  );
};

const Rodape = () => (
  <View style={styles.rodape}>
    <Text style={styles.textoRodape}>📱 APP007 - FlatList 02</Text>
    <Text style={styles.textoRodape}>Total de países: 8</Text>
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  cabecalho: { 
    backgroundColor: '#2c3e50', 
    paddingVertical: 20, 
    alignItems: 'center', 
    borderBottomWidth: 2, 
    borderBottomColor: '#3498db' 
  },
  titulo: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#fff' 
  },
  subtitulo: { 
    fontSize: 14, 
    color: '#ecf0f1', 
    marginTop: 5 
  },
  listaContainer: { 
    padding: 10 
  },
  itemContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 15, 
    marginVertical: 6, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3 
  },
  bandeira: { 
    fontSize: 40, 
    marginRight: 15 
  },
  textosContainer: { 
    flex: 1 
  },
  paisNome: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#2c3e50' 
  },
  capitalNome: { 
    fontSize: 14, 
    color: '#7f8c8d', 
    marginTop: 4 
  },
  rodape: { 
    backgroundColor: '#2c3e50', 
    paddingVertical: 12, 
    alignItems: 'center', 
    borderTopWidth: 2, 
    borderTopColor: '#3498db' 
  },
  textoRodape: { 
    fontSize: 12, 
    color: '#ecf0f1' 
  },
});
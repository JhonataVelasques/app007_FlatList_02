import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../src/styleSheet/estilos';

export default function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.textoRodape}>📱 APP007 - FlatList 02</Text>
      <Text style={estilos.textoRodape}>Total de países: 8</Text>
    </View>
  );
}
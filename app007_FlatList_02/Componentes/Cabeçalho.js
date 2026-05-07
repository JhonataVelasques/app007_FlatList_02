import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../src/styleSheet/estilos';

export default function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.titulo}>🌎 Países do Mundo</Text>
      <Text style={estilos.subtitulo}>Lista de países com suas capitais</Text>
    </View>
  );
}
import React from 'react';
import { View, FlatList, Text, Image } from 'react-native';
import { estilos } from '../src/styleSheet/estilos';
import paises from '../src/dados/paises.json';

export default function Conteudo() {
  const renderItem = ({ item }) => (
    <View style={estilos.itemContainer}>
      <View style={estilos.emojiContainer}>
        <Text style={estilos.bandeira}>{item.bandeira}</Text>
      </View>
      <View style={estilos.textosContainer}>
        <Text style={estilos.paisNome}>{item.pais}</Text>
        <Text style={estilos.capitalNome}>Capital: {item.capital}</Text>
      </View>
    </View>
  );

  return (
    <View style={estilos.conteudo}>
      <FlatList
        data={paises}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={estilos.listaContainer}
      />
    </View>
  );
}
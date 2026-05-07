import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalho: {
    backgroundColor: '#2c3e50',
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#3498db',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitulo: {
    fontSize: 14,
    color: '#ecf0f1',
    marginTop: 5,
  },
  conteudo: {
    flex: 1,
    padding: 10,
  },
  listaContainer: {
    paddingBottom: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emojiContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
  },
  bandeira: {
    fontSize: 32,
  },
  textosContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  paisNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  capitalNome: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  rodape: {
    backgroundColor: '#2c3e50',
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: '#3498db',
  },
  textoRodape: {
    fontSize: 12,
    color: '#ecf0f1',
  },
});
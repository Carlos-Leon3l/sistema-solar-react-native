import React, { useState } from 'react';
import { View, Text, Image, FlatList, Modal, TouchableOpacity, StyleSheet, Button, ImageBackground } from 'react-native';

class CorpoCeleste {
  constructor(id, nome, tipo, imagem, texto) {
    this.id = id;
    this.nome = nome;
    this.tipo = tipo; 
    this.imagem = imagem;
    this.texto = texto;
  }
}

class Estrela extends CorpoCeleste {
  constructor(id, nome, temperatura, imagem, texto) {
    super(id, nome, 'Estrela', imagem, texto);
    this.temperatura = temperatura;
  }
}

class Planeta extends CorpoCeleste {
  constructor(id, nome, dias, imagem, texto) {
    super(id, nome, 'Planeta', imagem, texto);
    this.dias = dias;
  }
}

const obterSistemaSolar = () => [
  new Estrela('0', 'Sol', '5.500 °C', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg/400px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg', 'A estrela central do Sistema Solar, responsável por manter tudo em órbita com sua gravidade.'),
  new Planeta('8', 'Netuno', '60.190 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg/400px-Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg', 'O planeta mais distante do Sol, conhecido por seus ventos supersônicos.'),
  new Planeta('7', 'Urano', '30.687 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/400px-Uranus2.jpg', 'Um gigante de gelo que gira de lado em relação à sua órbita.'),
  new Planeta('6', 'Saturno', '10.759 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/400px-Saturn_during_Equinox.jpg', 'Famoso por seu complexo e belo sistema de anéis.'),
  new Planeta('5', 'Júpiter', '4.333 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter.jpg/400px-Jupiter.jpg', 'O maior planeta do Sistema Solar, um gigante gasoso.'),
  new Planeta('4', 'Marte', '687 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/400px-OSIRIS_Mars_true_color.jpg', 'O planeta vermelho, alvo de muitas missões de exploração.'),
  new Planeta('3', 'Terra', '365 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/400px-The_Earth_seen_from_Apollo_17.jpg', 'Nosso lar, o único planeta conhecido a abrigar vida.'),
  new Planeta('2', 'Vênus', '225 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Venus_from_Mariner_10.jpg/400px-Venus_from_Mariner_10.jpg', 'Conhecido como a estrela d’alva, possui uma atmosfera densa e quente.'),
  new Planeta('1', 'Mercúrio', '88 dias terrestres', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/400px-Mercury_in_true_color.jpg', 'Planeta mais próximo do Sol e o menor do Sistema Solar.')
];

export default function App() {
  const [corposCelestes] = useState(obterSistemaSolar());
  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  const abrirDetalhes = (item) => {
    setItemSelecionado(item);
    setModalVisivel(true);
  };

  const renderizarItem = ({ item }) => (
    <TouchableOpacity style={estilos.cartaoItem} onPress={() => abrirDetalhes(item)}>
      <Image source={{ uri: item.imagem }} style={estilos.imagemMiniatura} />
      <Text style={estilos.textoNome}>{item.nome}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground 
      source={{ uri: 'https://usagif.com/wp-content/uploads/gif/outerspace-76.gif' }} 
      style={estilos.containerGeral}
    >
      <Text style={estilos.tituloCabecalho}>Explorador Espacial</Text>
      
      <FlatList
        data={corposCelestes}
        keyExtractor={(item) => item.id}
        renderItem={renderizarItem}
        numColumns={2}
        contentContainerStyle={estilos.listaContainer}
        columnWrapperStyle={estilos.linhaLista} 
      />

      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={estilos.modalFundo}>
          <View style={estilos.modalConteudo}>
            {itemSelecionado && (
              <>
                <Text style={estilos.modalTitulo}>{itemSelecionado.nome}</Text>
                <Image source={{ uri: itemSelecionado.imagem }} style={estilos.imagemExpandida} />
                
                {itemSelecionado.tipo === 'Planeta' ? (
                  <Text style={estilos.modalDadoExtra}>Órbita: {itemSelecionado.dias}</Text>
                ) : (
                  <Text style={estilos.modalDadoExtra}>Superfície: {itemSelecionado.temperatura}</Text>
                )}

                <Text style={estilos.modalDescricao}>{itemSelecionado.texto}</Text>
                <View style={estilos.botaoFechar}>
                  <Button title="Voltar" onPress={() => setModalVisivel(false)} color="#333" />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  containerGeral: { flex: 1, backgroundColor: '#000' }, 
  tituloCabecalho: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginTop: 40,
    marginBottom: 20, 
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10
  },
  listaContainer: { paddingHorizontal: 15, paddingBottom: 20 },
  linhaLista: { 
    justifyContent: 'center', 
    gap: 10 
  }, 
  cartaoItem: { 
    width: 145, 
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginVertical: 10, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.45)', 
    borderWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.8)', 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.5, 
    shadowRadius: 5 
  },
  imagemMiniatura: { 
    width: 110, 
    height: 110, 
    borderRadius: 55, 
    marginBottom: 10 
  },
  textoNome: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#FFF', 
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3
  },
  modalFundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  modalConteudo: { 
    width: '20%', 
    backgroundColor: '#FFF', 
    borderRadius: 18, 
    padding: 15, 
    alignItems: 'center', 
    elevation: 20 
  },
  modalTitulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 2, color: '#222' },
  imagemExpandida: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    marginVertical: 10 
  },
  modalDadoExtra: { fontSize: 14, fontWeight: 'bold', color: '#0056b3', marginBottom: 6 },
  modalDescricao: { fontSize: 14, textAlign: 'center', color: '#444', lineHeight: 20, marginBottom: 12 },
  botaoFechar: { width: '100%', borderRadius: 8, overflow: 'hidden', marginTop: 2 }
});
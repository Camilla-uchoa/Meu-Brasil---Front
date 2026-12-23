
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  FlatList,
  ActivityIndicator,
  Pressable
} from 'react-native';

import * as Location from 'expo-location';

export default function App() {

  const [municipios, setMunicipios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [localizacao, setLocalizacao] = useState(null);
  const [carregandoGPS, setCarregandoGPS] = useState(false);
  const [erroGPS, setErroGPS] = useState('');

  // Busca os municípios do IBGE
  useEffect(() => {
    async function buscarMunicipios() {
      try {
        const resposta = await fetch(
          'https://servicodados.ibge.gov.br/api/v1/localidades/estados/26/municipios'
        );

        if (!resposta.ok) {
          throw new Error('Erro ao consultar o IBGE');
        }

        const dados = await resposta.json();
        setMunicipios(dados);

      } catch (error) {
        setErro('Não foi possível carregar os municípios.');
      } finally {
        setCarregando(false);
      }
    }

    buscarMunicipios();
  }, []);

  // Solicita permissão e captura a localização
  async function obterLocalizacao() {
    setCarregandoGPS(true);
    setErroGPS('');

    try {
      const permissao =
        await Location.requestForegroundPermissionsAsync();

      if (permissao.status !== 'granted') {
        setErroGPS('Permissão de localização negada.');
        return;
      }

      const resultado =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      setLocalizacao(resultado.coords);

    } catch (error) {
      setErroGPS('Não foi possível obter sua localização.');
    } finally {
      setCarregandoGPS(false);
    }
  }

  // Exibe cada município
  function renderizarMunicipio({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.codigo}>
          Código IBGE: {item.id}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#123B35" barStyle="light-content" />

      <Text style={styles.title}>Meu Brasil 🇧🇷</Text>

      <Text style={styles.subtitle}>
        Municípios de Pernambuco
      </Text>

      {/* Área de localização */}
      <View style={styles.locationCard}>
        <Text style={styles.sectionTitle}>
          Minha localização 📍
        </Text>

        <Pressable
          style={styles.button}
          onPress={obterLocalizacao}
          disabled={carregandoGPS}
        >
          <Text style={styles.buttonText}>
            {carregandoGPS
              ? 'Obtendo localização...'
              : 'Capturar minha localização'}
          </Text>
        </Pressable>

        {carregandoGPS && (
          <ActivityIndicator color="#123B35" />
        )}

        {erroGPS !== '' && (
          <Text style={styles.erro}>{erroGPS}</Text>
        )}

        {localizacao && (
          <View>
            <Text style={styles.locationText}>
              Latitude: {localizacao.latitude.toFixed(6)}
            </Text>

            <Text style={styles.locationText}>
              Longitude: {localizacao.longitude.toFixed(6)}
            </Text>

            <Text style={styles.locationText}>
              Precisão: {localizacao.accuracy?.toFixed(1)} metros
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.total}>
        Municípios encontrados: {municipios.length}
      </Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#123B35" />
      ) : erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : (
        <FlatList
          data={municipios}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarMunicipio}
          contentContainerStyle={styles.lista}
        />
      )}

      <Text style={styles.footer}>
        Fonte: IBGE
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F2F6F4',
    paddingTop: 45,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#123B35',
  },

  subtitle: {
    fontSize: 16,
    color: '#52756B',
    marginTop: 5,
  },

  locationCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 18,
    marginBottom: 15,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#123B35',
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#123B35',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  locationText: {
    fontSize: 14,
    color: '#333333',
    marginTop: 6,
  },

  total: {
    fontSize: 14,
    color: '#52756B',
    marginBottom: 10,
  },

  lista: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 9,
  },

  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#123B35',
  },

  codigo: {
    fontSize: 12,
    color: '#777777',
    marginTop: 4,
  },

  erro: {
    color: 'red',
    marginTop: 8,
  },

  footer: {
    fontSize: 11,
    color: '#777777',
    textAlign: 'center',
    paddingVertical: 10,
  },

});

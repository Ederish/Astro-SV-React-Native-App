import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import CardNews from './CardNews';
import RenderHTML from 'react-native-render-html';
import { useWindowDimensions } from 'react-native';
import IframeRenderer, { iframeModel } from '@native-html/iframe-plugin';
import { defaultHTMLElementModels } from 'react-native-render-html';

const Post = () => {
  const route = useRoute();
  const { id, site, endpoint } = route.params;
  const { width } = useWindowDimensions();

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Configuración del renderizador de iframe
  const renderers = {
    iframe: IframeRenderer,
  };

  const customHTMLElementModels = {
    ...defaultHTMLElementModels,
    iframe: iframeModel,
  };

  // 🔹 Configuración de propiedades para iframes (WebView)
  const renderersProps = {
    iframe: {
      scalesPageToFit: true,
      webViewProps: {
        allowsFullscreenVideo: true,
        javaScriptEnabled: true,
        domStorageEnabled: true,
        style: {
          width: '100%',
          height: 300,
          borderRadius: 8,
          marginVertical: 16,
        },
      },
    },
  };

  useEffect(() => {
    if (!site || !endpoint) {
      setError('Faltan parámetros necesarios para cargar el contenido.');
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        let apiUrl = `${site}/wp-json/wp/v2/${endpoint}`;

        if (endpoint === 'posts') {
          if (Number(id) < 100) {
            apiUrl += `?categories=${id}&_embed`;
          } else {
            apiUrl += `/${id}?_embed`;
          }
        } else {
          apiUrl += `/${id}?_embed`;
        }

        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Error en la petición: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error('Error al cargar los datos:', err);
        setError('No se pudo cargar el contenido.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, site, endpoint]);

  // 🔹 Pantalla de carga
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#001c35" />
      </View>
    );
  }

  // 🔹 Manejo de errores
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  // 🔹 Si no hay contenido
  if (!data) {
    return (
      <View style={styles.center}>
        <Text>No se encontró contenido para mostrar.</Text>
      </View>
    );
  }

  // 🔹 Si es listado por categoría
  if (Array.isArray(data)) {
    return (
      <CardNews customEndpoint={`posts?categories=${id}`} site={site} />
    );
  }

  // 🔹 Si es post individual o página
  const title = data.title?.rendered || 'Sin título';
  const content = data.content?.rendered || '<p>Contenido no disponible</p>';
  const featuredImage = data._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const isFromCategory = endpoint !== 'posts' && Number(id) < 100;

  // 🔹 Estilos HTML
  const tagsStyles = {
    p: {
      fontSize: 16,
      color: '#292f36',
      lineHeight: 24,
      marginBottom: 12,
    },
    h1: {
      textAlign: 'center',
      fontSize: 28,
      fontWeight: 'bold',
      color: '#001c35',
      marginBottom: 12,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#001c35',
      marginBottom: 14,
    },
    a: {
      color: '#007aff',
      textDecorationLine: 'underline',
    },
    img: {
      marginVertical: 12,
      borderRadius: 8,
    },
  };

  // 🔹 Estilos de clases de bloques de WordPress
  const classesStyles = {
    'wp-block-image': {
      alignItems: 'center',
      marginVertical: 16,
    },
    'wp-block-video': {
      marginVertical: 16,
      backgroundColor: '#000',
      borderRadius: 8,
      overflow: 'hidden',
    },
    'wp-block-embed': {
      marginVertical: 16,
      alignItems: 'center',
    },
    'wp-block-embed__wrapper': {
      width: '100%',
      height: 300,
    },
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title.replace(/<\/?[^>]+(>|$)/g, '')}</Text>

      {featuredImage && !isFromCategory && (
        <ImageBackground
          source={{ uri: featuredImage }}
          style={styles.banner}
        />
      )}

      <View style={styles.content}>
        <RenderHTML
          contentWidth={width}
          source={{ html: content }}
          tagsStyles={tagsStyles}
          classesStyles={classesStyles}
          renderers={renderers}
          customHTMLElementModels={customHTMLElementModels}
          renderersProps={renderersProps}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e3eafc',
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#001c35',
    marginBottom: 16,
  },
  banner: {
    width: '100%',
    height: 300,
    backgroundColor: '#333',
    marginBottom: 16,
  },
  content: {
    paddingBottom: 32,
  },
});

export default Post;

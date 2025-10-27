import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Button,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CardNews = ({
  customEndpoint,
  site = 'https://astro.org.sv',
  title = 'Noticias',
}) => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const perPage = 6;

  const navigation = useNavigation();

  useEffect(() => {
    if (!site) return;

    const endpointToUse = customEndpoint
      ? `${site}/wp-json/wp/v2/${customEndpoint}&page=${page}&per_page=${perPage}&_embed`
      : `${site}/wp-json/wp/v2/posts?_embed&page=${page}&per_page=${perPage}`;

    fetch(endpointToUse)
      .then((resp) => {
        if (!resp.ok) throw new Error('Error al cargar datos');
        const total = resp.headers.get('X-WP-TotalPages');
        setTotalPages(parseInt(total, 10));
        return resp.json();
      })
      .then((json) => {
        setData(json);
        setError(null);
      })
      .catch((err) => {
        console.error('Error al cargar datos:', err);
        setError('No se pudo cargar la información.');
      });
  }, [page, site, customEndpoint]);

  const handlePrevious = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {error && <Text style={styles.error}>{error}</Text>}

      {data.length === 0 && !error ? (
        <ActivityIndicator size="large" color="#001c35" />
      ) : (
        <>
          <View style={styles.cardContainer}>
            {data.map((post) => {
              const featuredImage =
                post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

              return (
                <TouchableOpacity
                  key={post.id}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate('Post', {
                      id: post.id,
                      site,
                      endpoint: 'posts',
                    })
                  }
                >
                  <Text style={styles.cardTitle}>
                    {post.title.rendered.replace(/<\/?[^>]+(>|$)/g, '')}
                  </Text>
                  {featuredImage && (
                    <Image
                      source={{ uri: featuredImage }}
                      style={styles.image}
                    />
                  )}
                  <Text style={styles.excerpt}>
                    {post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, '')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.pagination}>
            <Button
              title="← Anterior"
              onPress={handlePrevious}
              disabled={page === 1}
              color={page === 1 ? '#ccc' : '#001c35'}
            />
            <Text style={styles.pageText}>
              Página {page} de {totalPages}
            </Text>
            <Button
              title="Siguiente →"
              onPress={handleNext}
              disabled={page === totalPages}
              color={page === totalPages ? '#ccc' : '#001c35'}
            />
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#e3eafc',
  },
  title: {
    fontSize: 24,
    fontStyle: 'italic',
    marginBottom: 24,
    color: '#001c35',
  },
  error: {
    color: 'red',
    marginBottom: 16,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 8,
    color: '#001c35',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    resizeMode: 'cover',
    marginBottom: 12,
  },
  excerpt: {
    fontSize: 14,
    color: '#001c35',
  },
  pagination: {
    marginTop:24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  pageText: {
    marginVertical: 8,
    fontSize: 16,
    color: '#001c35',
  },
});

export default CardNews;
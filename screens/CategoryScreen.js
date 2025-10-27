import React from 'react';
import CardNews from '../components/CardNews';
import { useRoute } from '@react-navigation/native';

export default function CategoryScreen() {
  const route = useRoute();
  const { id, site } = route.params;

  return (
    <CardNews
      customEndpoint={`posts?categories=${id}`}
      site={site}
      title="Noticias por categoría"
    />
  );
}
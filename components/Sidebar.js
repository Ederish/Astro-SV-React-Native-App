import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Sidebar = ({ visible }) => {
  const navigation = useNavigation();

  const [expanded, setExpanded] = useState({
    nosotros: false,
    publicaciones: false,
    eventos: false,
  });

  const toggleSection = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNavigation = (item) => {
    if (item.endpoint === 'internal') {
      navigation.navigate(item.link);
    } else {
      navigation.navigate('Post', {
        id: item.id,
        site: 'https://astro.org.sv',
        endpoint: item.endpoint,
      });
    }
  };

  if (!visible) return null;

  return (
    <View style={styles.sidebar}>
      {/* Inicio */}
      <TouchableOpacity
        style={styles.row}
        onPress={() => handleNavigation({ link: 'Home', endpoint: 'internal' })}
      >
        <Text style={styles.title}>Inicio</Text>
      </TouchableOpacity>

      {/* Sobre Nosotros */}
      <TouchableOpacity style={styles.row} onPress={() => toggleSection('nosotros')}>
        <Text style={styles.title}>Sobre Nosotros</Text>
      </TouchableOpacity>
      {expanded.nosotros && (
        <View style={styles.submenu}>
          {[
            { title: 'Nuestra Historia', id: 19, endpoint: 'pages' },
            { title: 'Junta Directiva', id: 17, endpoint: 'pages' },
            { title: 'Observatorio', id: 26, endpoint: 'pages' },
            { title: 'Nuestras Actividades', id: 7, endpoint: 'pages' },
            { title: 'Únete a Nosotros', id: 11, endpoint: 'pages' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.subrow} onPress={() => handleNavigation(item)}>
              <Text style={styles.subtitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Publicaciones */}
      <TouchableOpacity style={styles.row} onPress={() => toggleSection('publicaciones')}>
        <Text style={styles.title}>Publicaciones</Text>
      </TouchableOpacity>
      {expanded.publicaciones && (
        <View style={styles.submenu}>
          {[
            { title: 'Imagen del Día', id: 4, endpoint: 'posts' },
            { title: 'Ponencias', id: 7, endpoint: 'posts' },
            { title: 'Podcasts', id: 10, endpoint: 'posts' },
            { title: 'Revista', id: 8441, endpoint: 'pages' },
            { title: 'Videos', id: 13, endpoint: 'posts' },
            { title: 'Galería', id: 5, endpoint: 'posts' },
            { title: 'Boletines', id: 13, endpoint: 'pages' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.subrow} onPress={() => handleNavigation(item)}>
              <Text style={styles.subtitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Eventos */}
      <TouchableOpacity style={styles.row} onPress={() => toggleSection('eventos')}>
        <Text style={styles.title}>Eventos</Text>
      </TouchableOpacity>
      {expanded.eventos && (
        <View style={styles.submenu}>
          {[
            { title: 'Del mes', id: 3, endpoint: 'posts' },
            { title: 'Calendario Lunar', id: 2858, endpoint: 'pages' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.subrow} onPress={() => handleNavigation(item)}>
              <Text style={styles.subtitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Enlaces */}
      <TouchableOpacity
        style={styles.row}
        onPress={() => handleNavigation({ title: 'Enlaces', id: 8444, endpoint: 'pages' })}
      >
        <Text style={styles.title}>Enlaces</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 250,
    height: '100%',
    backgroundColor: '#001c35',
    padding: 10,
    zIndex: 1000,
  },
  row: {
    height: 50,
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginBottom: 4,
  },
  title: {
    color: '#fff',
    fontSize: 16,
  },
  submenu: {
    paddingLeft: 20,
    marginBottom: 8,
  },
  subrow: {
    paddingVertical: 6,
  },
  subtitle: {
    color: '#fff',
    fontSize: 14,
  },
});
export default Sidebar;
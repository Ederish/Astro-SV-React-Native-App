import { StyleSheet } from 'react-native';

export const cardStyles = StyleSheet.create({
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
    gap: 16, // si no funciona, usa marginHorizontal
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
    marginTop: 24,
    alignItems: 'center',
    gap: 12,
  },
  pageText: {
    marginVertical: 8,
    fontSize: 16,
    color: '#001c35',
  },
});
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { SafeAreaView, Text, TextInput, View } from 'react-native';

import MoviesList from './MoviesList';
import { fetchMovies } from './movieApi';
import { styles } from './styles';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
      setMovies([]);
      setError('');
      setLoading(false);
      return;
    }

    let isMounted = true;
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        const apiMovies = await fetchMovies(normalizedQuery, { type: 'movie' });

        if (isMounted) {
          setMovies(apiMovies);
        }
      } catch {
        if (isMounted) {
          setError('Nao foi possivel pesquisar agora.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [query]);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.searchHeader}>
        <Text style={styles.title}>Encontre um filme</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={22} color="#64748b" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Digite o nome do filme"
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>
      </View>

      <MoviesList
        movies={movies}
        loading={loading}
        error={error}
        emptyMessage={query.trim() ? 'Nenhum filme encontrado.' : 'Digite um filme para pesquisar.'}
      />
    </SafeAreaView>
  );
}

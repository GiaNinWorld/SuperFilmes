import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';

import MoviesList from './MoviesList';
import { fetchRandomRecentMovies } from './movieApi';
import { styles } from './styles';

export default function HomeScreen() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadMovies({ isRefresh = false } = {}) {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError('');
      const apiMovies = await fetchRandomRecentMovies();
      setMovies(apiMovies);
    } catch {
      setError('Nao foi possivel carregar os filmes.');
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>SuperFilmes</Text>
        <Text style={styles.subtitle}>Filmes recentes sorteados a cada carregamento.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => loadMovies({ isRefresh: true })}
          style={({ pressed }) => [styles.refreshButton, pressed && styles.refreshButtonPressed]}
        >
          <Ionicons name="shuffle-outline" size={18} color="#ffffff" />
          <Text style={styles.refreshButtonText}>Sortear filmes</Text>
        </Pressable>
      </View>

      <MoviesList
        movies={movies}
        loading={loading}
        refreshing={refreshing}
        onRefresh={() => loadMovies({ isRefresh: true })}
        error={error}
        emptyMessage="Nenhum filme encontrado."
      />
    </SafeAreaView>
  );
}

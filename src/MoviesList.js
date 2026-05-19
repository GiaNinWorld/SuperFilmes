import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';

import MovieCard from './MovieCard';
import { styles } from './styles';

export default function MoviesList({
  movies,
  emptyMessage,
  error,
  loading,
  onRefresh,
  refreshing = false,
}) {
  if (loading) {
    return (
      <View style={styles.feedbackState}>
        <ActivityIndicator color="#2563eb" size="large" />
        <Text style={styles.feedbackText}>Carregando filmes...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.feedbackState}>
        <Ionicons name="warning-outline" size={42} color="#dc2626" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.imdbID}
      contentContainerStyle={styles.listContent}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2563eb" />
        ) : undefined
      }
      renderItem={({ item }) => <MovieCard movie={item} />}
      ListEmptyComponent={
        <View style={styles.feedbackState}>
          <Ionicons name="search-outline" size={42} color="#94a3b8" />
          <Text style={styles.feedbackText}>{emptyMessage}</Text>
        </View>
      }
    />
  );
}

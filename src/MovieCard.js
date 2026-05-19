import { Ionicons } from '@expo/vector-icons';
import { Iconify } from 'react-native-iconify';
import { Image, Text, View } from 'react-native';

import { styles } from './styles';

export default function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';
  const rottenTomatoes =
    movie.Ratings?.find((rating) => rating.Source === 'Rotten Tomatoes')?.Value ?? 'N/A';
  const imdbRating = movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : 'N/A';
  const runtime = movie.Runtime && movie.Runtime !== 'N/A' ? movie.Runtime : 'Runtime N/A';
  const genre = movie.Genre && movie.Genre !== 'N/A' ? movie.Genre : 'Genre N/A';

  return (
    <View style={styles.movieCard}>
      <View style={styles.poster}>
        {hasPoster ? (
          <Image source={{ uri: movie.Poster }} style={styles.posterImage} resizeMode="cover" />
        ) : (
          <Ionicons name="film-outline" size={30} color="#f8fafc" />
        )}
      </View>

      <View style={styles.movieInfo}>
        <View style={styles.movieHeader}>
          <Text style={styles.movieTitle} numberOfLines={2}>
            {movie.Title}
          </Text>
          <View style={styles.yearBadge}>
            <Text style={styles.yearText}>{movie.Year}</Text>
          </View>
        </View>

        <Text style={styles.movieMeta} numberOfLines={2}>
          {genre}
        </Text>
        <Text style={styles.movieDescription}>{runtime}</Text>

        <View style={styles.ratingRow}>
          <View style={styles.scoreBadge}>
            <Ionicons name="star" size={13} color="#f59e0b" />
            <Text style={styles.scoreText}>IMDb {imdbRating}</Text>
          </View>
          <View style={styles.scoreBadge}>
            <Iconify icon="icon-park-outline:tomato" size={14} color="#dc2626" />
            <Text style={styles.scoreText}>RT {rottenTomatoes}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

import { Link } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MOBILE_CATEGORIES } from '../../services/catalog';
import { theme } from '../../theme';

export default function CategoriesTabScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {MOBILE_CATEGORIES.map((cat) => (
        <Link key={cat.slug} href={`/search?q=${encodeURIComponent(cat.label)}`} asChild>
          <Pressable style={styles.card}>
            <Image source={cat.image} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{cat.label}</Text>
              <Text style={styles.subtitle}>Explore curated {cat.label.toLowerCase()} styles</Text>
            </View>
            <Text style={styles.arrow}>&rsaquo;</Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 14, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  image: { width: 64, height: 76, borderRadius: 6 },
  title: { fontSize: 17, fontWeight: '800', color: theme.colors.text },
  subtitle: { fontSize: 13, color: theme.colors.textMuted, marginTop: 2 },
  arrow: { fontSize: 26, color: theme.colors.textMuted },
});

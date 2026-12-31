import { useState } from 'react';
import { Link, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { MOBILE_PRODUCTS, formatINR } from '../../services/catalog';
import { theme } from '../../theme';

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(params.q || '');

  const filtered = MOBILE_PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase().includes(q);
  });

  return (
    <View style={styles.root}>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Search sarees, kurtas, blazers, dresses..."
          placeholderTextColor={theme.colors.textMuted}
          autoFocus={!params.q}
        />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.count}>{filtered.length} styles found</Text>
        {filtered.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} asChild>
            <Pressable style={styles.row}>
              <Image source={p.image} style={styles.thumb} />
              <View style={{ flex: 1 }}>
                <Text style={styles.brand}>{p.brand}</Text>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.price}>{formatINR(p.price)}</Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background },
  searchWrap: { padding: 14, backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  input: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceMuted,
    color: theme.colors.text,
  },
  content: { padding: 14, gap: 10 },
  count: { fontSize: 12, fontWeight: '700', color: theme.colors.textMuted, marginBottom: 4 },
  row: { flexDirection: 'row', gap: 12, padding: 10, backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' },
  thumb: { width: 64, height: 80, borderRadius: 6 },
  brand: { fontSize: 11, fontWeight: '800', color: theme.colors.text, textTransform: 'uppercase' },
  name: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '800', color: theme.colors.text, marginTop: 4 },
});

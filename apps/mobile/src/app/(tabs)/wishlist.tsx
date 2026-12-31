import { Link, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MOBILE_PRODUCTS, formatINR } from '../../services/catalog';
import { useMobileStore } from '../../store/MobileStoreContext';
import { theme } from '../../theme';

export default function WishlistTabScreen() {
  const router = useRouter();
  const { wishlistIds, toggleWishlist, addToCart } = useMobileStore();
  const saved = MOBILE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  if (saved.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Your wishlist is empty</Text>
        <Text style={styles.subtitle}>Tap the heart icon on any style to save it for later.</Text>
        <Link href="/(tabs)" asChild>
          <Pressable style={styles.cta}><Text style={styles.ctaText}>Explore Styles</Text></Pressable>
        </Link>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {saved.map((p) => (
        <View key={p.id} style={styles.card}>
          <Image source={p.image} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.brand}>{p.brand}</Text>
            <Text style={styles.name}>{p.name}</Text>
            <Text style={styles.price}>{formatINR(p.price)}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
              <Pressable
                style={styles.moveBtn}
                onPress={() => {
                  if (p.sizes.length > 1) {
                    router.push(`/product/${p.id}`);
                    return;
                  }
                  addToCart(p, p.sizes[0]);
                  toggleWishlist(p.id);
                }}
              >
                <Text style={styles.moveText}>{p.sizes.length > 1 ? 'Select Size' : 'Move to Bag'}</Text>
              </Pressable>
              <Pressable style={styles.removeBtn} onPress={() => toggleWishlist(p.id)}>
                <Text style={styles.removeText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 14, gap: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: theme.colors.background },
  title: { fontSize: 20, fontWeight: '800', color: theme.colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: theme.colors.textMuted, textAlign: 'center', marginBottom: 16 },
  cta: { backgroundColor: theme.colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: theme.radius.sm },
  ctaText: { color: '#fff', fontWeight: '700' },
  card: { flexDirection: 'row', gap: 12, backgroundColor: theme.colors.surface, padding: 12, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border },
  thumb: { width: 80, height: 104, borderRadius: 6 },
  brand: { fontSize: 11, fontWeight: '800', color: theme.colors.text, textTransform: 'uppercase' },
  name: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '800', color: theme.colors.text, marginTop: 4 },
  moveBtn: { backgroundColor: theme.colors.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 4 },
  moveText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  removeBtn: { borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 4 },
  removeText: { color: theme.colors.textMuted, fontSize: 12, fontWeight: '700' },
});

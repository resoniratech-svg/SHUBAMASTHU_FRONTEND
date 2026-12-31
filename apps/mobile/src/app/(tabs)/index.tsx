import { Link } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HERO_IMAGE, MOBILE_CATEGORIES, MOBILE_PRODUCTS, formatINR } from '../../services/catalog';
import { useMobileStore } from '../../store/MobileStoreContext';
import { theme } from '../../theme';

export default function HomeTabScreen() {
  const { wishlistIds, toggleWishlist } = useMobileStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Search Trigger */}
      <Link href="/search" asChild>
        <Pressable style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={theme.colors.textMuted} />
          <Text style={styles.searchPlaceholder}>Search sarees, kurtas, linen dresses...</Text>
        </Pressable>
      </Link>

      {/* Hero Editorial Card */}
      <View style={styles.heroCard}>
        <Image source={HERO_IMAGE} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroEyebrow}>NEW SEASON EDIT 2026</Text>
          <Text style={styles.heroTitle}>Timeless Craft, Modern Silhouette</Text>
          <Text style={styles.heroSubtitle}>Handloom sarees, tailored linen &amp; festive clothing.</Text>
        </View>
      </View>

      {/* Horizontal Category Strip */}
      <Text style={styles.sectionTitle}>Shop by Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
        {MOBILE_CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/search?q=${encodeURIComponent(cat.label)}`} asChild>
            <Pressable style={styles.catItem}>
              <Image source={cat.image} style={styles.catImage} />
              <Text style={styles.catLabel}>{cat.label}</Text>
            </Pressable>
          </Link>
        ))}
      </ScrollView>

      {/* Featured Product Grid */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <Link href="/search" style={styles.seeAll}>View All</Link>
      </View>

      <View style={styles.grid}>
        {MOBILE_PRODUCTS.map((product) => {
          const liked = wishlistIds.includes(product.id);
          const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
          return (
            <Link key={product.id} href={`/product/${product.id}`} asChild>
              <Pressable style={styles.productCard}>
                <View style={styles.productMedia}>
                  <Image source={product.image} style={styles.productImage} resizeMode="cover" />
                  <Pressable
                    style={styles.wishBtn}
                    onPress={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    accessibilityLabel="Toggle wishlist"
                  >
                    <Ionicons
                      name={liked ? 'heart' : 'heart-outline'}
                      size={18}
                      color={liked ? theme.colors.primary : theme.colors.text}
                    />
                  </Pressable>
                  {product.badge ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{product.badge}</Text>
                    </View>
                  ) : null}
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.brand} numberOfLines={1}>{product.brand}</Text>
                  <Text style={styles.prodName} numberOfLines={1}>{product.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{formatINR(product.price)}</Text>
                    <Text style={styles.mrp}>{formatINR(product.mrp)}</Text>
                    <Text style={styles.discount}>{discount}% OFF</Text>
                  </View>
                </View>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 14, paddingBottom: 32 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    height: 44,
    marginBottom: 14,
  },
  searchPlaceholder: { color: theme.colors.textMuted, fontSize: 14 },
  heroCard: {
    height: 220,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#1A1715',
  },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'flex-end',
    padding: 18,
    backgroundColor: 'rgba(20, 16, 13, 0.45)',
  },
  heroEyebrow: { color: '#F5C976', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 4 },
  heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 4 },
  heroSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: theme.colors.text, marginBottom: 10 },
  seeAll: { color: theme.colors.primary, fontSize: 13, fontWeight: '700', marginBottom: 10 },
  catRow: { gap: 12, paddingBottom: 4 },
  catItem: { alignItems: 'center', width: 72 },
  catImage: { width: 66, height: 66, borderRadius: 33, borderWidth: 1, borderColor: theme.colors.border },
  catLabel: { marginTop: 6, fontSize: 12, fontWeight: '600', color: theme.colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  productCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  productMedia: { height: 210, position: 'relative', backgroundColor: theme.colors.surfaceMuted },
  productImage: { width: '100%', height: '100%' },
  wishBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800', letterSpacing: 0.6 },
  cardBody: { padding: 10, gap: 2 },
  brand: { fontSize: 11, fontWeight: '800', color: theme.colors.text, textTransform: 'uppercase' },
  prodName: { fontSize: 12, color: theme.colors.textSecondary },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 4, marginTop: 4 },
  price: { fontSize: 13, fontWeight: '800', color: theme.colors.text },
  mrp: { fontSize: 11, color: theme.colors.textMuted, textDecorationLine: 'line-through' },
  discount: { fontSize: 10, fontWeight: '700', color: theme.colors.secondary },
});

import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MOBILE_PRODUCTS, formatINR } from '../../services/catalog';
import { useMobileStore } from '../../store/MobileStoreContext';
import { theme } from '../../theme';

export default function ProductDetailScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlistIds } = useMobileStore();
  const product = MOBILE_PRODUCTS.find((p) => p.id === productId) || MOBILE_PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.length === 1 ? product.sizes[0] : '',
  );
  const [sizeError, setSizeError] = useState('');
  const liked = wishlistIds.includes(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={product.image} style={styles.image} resizeMode="cover" />
        <View style={styles.body}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.title}>{product.name}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={13} color="#15803D" />
            <Text style={styles.ratingText}>{product.rating.toFixed(1)} / 5.0 · Verified Ratings</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatINR(product.price)}</Text>
            <Text style={styles.mrp}>{formatINR(product.mrp)}</Text>
            <Text style={styles.discount}>({discount}% OFF)</Text>
          </View>
          <Text style={styles.taxNote}>Inclusive of all taxes · Direct from SHUBAMASTHU</Text>

          <Text style={styles.sectionLabel}>SELECT SIZE</Text>
          <View style={styles.sizeRow}>
            {product.sizes.map((size) => (
              <Pressable
                key={size}
                style={[styles.sizeBtn, selectedSize === size && styles.sizeBtnActive]}
                onPress={() => {
                  setSelectedSize(size);
                  setSizeError('');
                }}
              >
                <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextActive]}>
                  {size}
                </Text>
              </Pressable>
            ))}
          </View>
          {sizeError ? <Text style={styles.sizeError}>{sizeError}</Text> : null}

          <Text style={styles.sectionLabel}>DESCRIPTION</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable style={styles.wishBtn} onPress={() => toggleWishlist(product.id)}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={22}
            color={liked ? theme.colors.primary : theme.colors.text}
          />
        </Pressable>
        <Pressable
          style={styles.ctaBtn}
          onPress={() => {
            if (product.sizes.length > 0 && !selectedSize) {
              setSizeError('Please select a size before adding to bag.');
              return;
            }
            addToCart(product, selectedSize);
            router.push('/(tabs)/cart');
          }}
        >
          <Ionicons name="bag-outline" size={18} color="#FFFFFF" />
          <Text style={styles.ctaText}>ADD TO BAG</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingBottom: 90 },
  image: { width: '100%', height: 420 },
  body: { padding: 16 },
  brand: { fontSize: 12, fontWeight: '800', color: theme.colors.secondary, textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginTop: 4 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', backgroundColor: '#ECFDF3', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginTop: 8 },
  ratingText: { fontSize: 12, fontWeight: '700', color: '#15803D' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 10 },
  price: { fontSize: 22, fontWeight: '800', color: theme.colors.text },
  mrp: { fontSize: 15, color: theme.colors.textMuted, textDecorationLine: 'line-through' },
  discount: { fontSize: 14, fontWeight: '700', color: theme.colors.secondary },
  taxNote: { fontSize: 12, color: theme.colors.success, marginTop: 2, fontWeight: '600' },
  sectionLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: theme.colors.text, marginTop: 20, marginBottom: 8 },
  sizeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  sizeBtnActive: { borderColor: theme.colors.primary, backgroundColor: theme.colors.primaryLight },
  sizeText: { fontSize: 13, fontWeight: '700', color: theme.colors.text },
  sizeTextActive: { color: theme.colors.primary },
  sizeError: { color: theme.colors.error, fontSize: 12, fontWeight: '700', marginTop: 8 },
  desc: { fontSize: 14, color: theme.colors.textSecondary, lineHeight: 22 },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 10,
    padding: 12,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  wishBtn: {
    width: 52,
    height: 48,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBtn: {
    flex: 1,
    height: 48,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14, letterSpacing: 0.8 },
});

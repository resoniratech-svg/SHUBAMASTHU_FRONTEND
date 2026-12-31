import { Link } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatINR } from '../../services/catalog';
import { useMobileStore } from '../../store/MobileStoreContext';
import { theme } from '../../theme';

export default function CartTabScreen() {
  const { cart, cartSubtotal, updateQty } = useMobileStore();

  if (cart.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Your bag is empty</Text>
        <Text style={styles.subtitle}>Add your favourite styles to review totals and checkout.</Text>
        <Link href="/(tabs)" asChild>
          <Pressable style={styles.cta}><Text style={styles.ctaText}>Continue Shopping</Text></Pressable>
        </Link>
      </View>
    );
  }

  const shipping = cartSubtotal >= 1499 ? 0 : 99;
  const total = cartSubtotal + shipping;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        {cart.map((item) => (
          <View key={`${item.product.id}-${item.size}`} style={styles.card}>
            <Image source={item.product.image} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{item.product.brand}</Text>
              <Text style={styles.name}>{item.product.name}</Text>
              <Text style={styles.meta}>Size: {item.size}</Text>
              <View style={styles.bottomRow}>
                <View style={styles.qtyRow}>
                  <Pressable style={styles.qtyBtn} onPress={() => updateQty(item.product.id, item.size, -1)}>
                    <Text style={styles.qtyBtnText}>−</Text>
                  </Pressable>
                  <Text style={styles.qtyVal}>{item.quantity}</Text>
                  <Pressable style={styles.qtyBtn} onPress={() => updateQty(item.product.id, item.size, 1)}>
                    <Text style={styles.qtyBtnText}>+</Text>
                  </Pressable>
                </View>
                <Text style={styles.price}>{formatINR(item.product.price * item.quantity)}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.summary}>
          <View style={styles.row}><Text style={styles.muted}>Subtotal</Text><Text>{formatINR(cartSubtotal)}</Text></View>
          <View style={styles.row}><Text style={styles.muted}>Delivery</Text><Text style={{ color: shipping === 0 ? theme.colors.success : theme.colors.text }}>{shipping === 0 ? 'FREE' : formatINR(shipping)}</Text></View>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Total Payable</Text><Text style={styles.totalLabel}>{formatINR(total)}</Text></View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Link href="/checkout" asChild>
          <Pressable style={styles.checkoutBtn}>
            <Text style={styles.ctaText}>PROCEED TO CHECKOUT ({formatINR(total)})</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 14, gap: 12, paddingBottom: 90 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: theme.colors.background },
  title: { fontSize: 20, fontWeight: '800', color: theme.colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: theme.colors.textMuted, textAlign: 'center', marginBottom: 16 },
  cta: { backgroundColor: theme.colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: theme.radius.sm },
  ctaText: { color: '#fff', fontWeight: '800', letterSpacing: 0.4 },
  card: { flexDirection: 'row', gap: 12, backgroundColor: theme.colors.surface, padding: 12, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border },
  thumb: { width: 80, height: 104, borderRadius: 6 },
  brand: { fontSize: 11, fontWeight: '800', color: theme.colors.text, textTransform: 'uppercase' },
  name: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 2 },
  meta: { fontSize: 12, color: theme.colors.textMuted, marginTop: 4 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { width: 28, height: 28, borderRadius: 4, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontWeight: '800', fontSize: 15 },
  qtyVal: { fontWeight: '700' },
  price: { fontSize: 15, fontWeight: '800', color: theme.colors.text },
  summary: { backgroundColor: theme.colors.surface, padding: 14, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  muted: { color: theme.colors.textMuted },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 10, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: '800', color: theme.colors.text },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 12, backgroundColor: theme.colors.surface, borderTopWidth: 1, borderTopColor: theme.colors.border },
  checkoutBtn: { backgroundColor: theme.colors.primary, height: 48, borderRadius: theme.radius.sm, alignItems: 'center', justifyContent: 'center' },
});

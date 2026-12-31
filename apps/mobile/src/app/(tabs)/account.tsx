import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';

const LINKS = [
  { href: '/orders', label: 'My Orders', icon: 'cube-outline' as const },
  { href: '/profile', label: 'Profile Details', icon: 'person-outline' as const },
  { href: '/profile/addresses', label: 'Saved Addresses', icon: 'location-outline' as const },
  { href: '/support', label: 'Help & Support', icon: 'help-circle-outline' as const },
  { href: '/support/faq', label: 'FAQ', icon: 'chatbubble-ellipses-outline' as const },
  { href: '/legal/privacy', label: 'Privacy Policy', icon: 'shield-checkmark-outline' as const },
  { href: '/legal/terms', label: 'Terms of Service', icon: 'document-text-outline' as const },
];

export default function AccountTabScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.title}>Welcome to SHUBAMASTHU</Text>
        <Text style={styles.subtitle}>Sign in to sync orders, wishlist, and saved addresses.</Text>
        <Link href="/(auth)/login" asChild>
          <Pressable style={styles.cta}><Text style={styles.ctaText}>Login / Register</Text></Pressable>
        </Link>
      </View>

      <View style={styles.list}>
        {LINKS.map((item) => (
          <Link key={item.href} href={item.href as any} asChild>
            <Pressable style={styles.row}>
              <Ionicons name={item.icon} size={20} color={theme.colors.primary} />
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 14, gap: 14 },
  banner: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, padding: 18 },
  title: { fontSize: 19, fontWeight: '800', color: theme.colors.text },
  subtitle: { fontSize: 13, color: theme.colors.textMuted, marginTop: 4, marginBottom: 14 },
  cta: { backgroundColor: theme.colors.primary, paddingVertical: 11, borderRadius: theme.radius.sm, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '800' },
  list: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: theme.colors.text },
});

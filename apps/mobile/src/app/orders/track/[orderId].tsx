import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function TrackOrderScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Track Order</Text>
      <Text style={styles.subtitle}>Tracking shipment for order: {orderId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FAF8F5' },
  title: { fontSize: 24, fontWeight: '700', color: '#1F1B18', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#6B625A' },
});

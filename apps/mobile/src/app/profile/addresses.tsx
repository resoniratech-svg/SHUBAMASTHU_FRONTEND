import { StyleSheet, Text, View } from 'react-native';

export default function AddressesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Addresses</Text>
      <Text style={styles.subtitle}>Manage your delivery addresses.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FAF8F5',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F1B18',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B625A',
    lineHeight: 22,
  },
});

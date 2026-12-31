import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MobileStoreProvider } from '../store/MobileStoreContext';

export default function RootLayout() {
  return (
    <MobileStoreProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#1A1715',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="product/[productId]" options={{ headerShown: true, title: 'Product Details' }} />
        <Stack.Screen name="search/index" options={{ headerShown: true, title: 'Search' }} />
        <Stack.Screen name="checkout/index" options={{ headerShown: true, title: 'Checkout' }} />
        <Stack.Screen name="checkout/address" options={{ headerShown: true, title: 'Address' }} />
        <Stack.Screen name="checkout/payment" options={{ headerShown: true, title: 'Payment' }} />
        <Stack.Screen name="orders/index" options={{ headerShown: true, title: 'My Orders' }} />
        <Stack.Screen name="orders/[orderId]" options={{ headerShown: true, title: 'Order Details' }} />
        <Stack.Screen name="orders/track/[orderId]" options={{ headerShown: true, title: 'Track Order' }} />
        <Stack.Screen name="profile/index" options={{ headerShown: true, title: 'Profile' }} />
        <Stack.Screen name="profile/addresses" options={{ headerShown: true, title: 'Addresses' }} />
        <Stack.Screen name="support/index" options={{ headerShown: true, title: 'Support' }} />
        <Stack.Screen name="support/faq" options={{ headerShown: true, title: 'FAQ' }} />
        <Stack.Screen name="legal/privacy" options={{ headerShown: true, title: 'Privacy Policy' }} />
        <Stack.Screen name="legal/terms" options={{ headerShown: true, title: 'Terms of Service' }} />
      </Stack>
    </MobileStoreProvider>
  );
}

import { AppProvider, useApp } from './AppContext';
import BottomNav from './components/BottomNav';
import OnboardingScreen from './screens/OnboardingScreen';
import BuyerScreen from './screens/BuyerScreen';
import ArtisanScreen from './screens/ArtisanScreen';
import AddProductScreen from './screens/AddProductScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import ArtisanProfileScreen from './screens/ArtisanProfileScreen';
import AIAssistantScreen from './screens/AIAssistantScreen';
import CartScreen from './screens/CartScreen';
import CraftStoryScreen from './screens/CraftStoryScreen';
import NotificationsScreen from './screens/NotificationsScreen';

function AppShell() {
  const { mode, artisanTab, overlay } = useApp();

  const showNav = mode === 'buyer' || mode === 'artisan';
  const showAddProduct = mode === 'artisan' && artisanTab === 'add-product';

  return (
    <div style={{
  width: '100%',
  minHeight: '100dvh',
  height: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  background: '#FAF6EE',
  position: 'relative',
  overflow: 'hidden',
}}>
      {/* Main scrollable content */}
      <div style={{ flex: 1, overflowY: overlay ? 'hidden' : 'auto', position: 'relative' }}>
        {mode === 'onboarding' && <OnboardingScreen />}
        {mode === 'buyer' && <BuyerScreen />}
        {mode === 'artisan' && !showAddProduct && <ArtisanScreen />}
        {showAddProduct && <AddProductScreen />}
      </div>

      {/* Bottom navigation */}
      {showNav && <BottomNav />}

      {/* Overlay screens — rendered on top as full-screen layers */}
      {overlay && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: '#FAF6EE',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          overflowY: overlay === 'ai-assistant' ? 'hidden' : 'auto',
        }}>
          {overlay === 'product-detail' && <ProductDetailScreen />}
          {overlay === 'artisan-profile' && <ArtisanProfileScreen />}
          {overlay === 'ai-assistant' && <AIAssistantScreen />}
          {overlay === 'cart' && <CartScreen />}
          {overlay === 'craft-story' && <CraftStoryScreen />}
          {overlay === 'notifications' && <NotificationsScreen />}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

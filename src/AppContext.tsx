import { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, AppActions, Mode, BuyerTab, ArtisanTab, OverlayScreen, CartItem } from './types';

type AppContextType = AppState & AppActions;

const AppContext = createContext<AppContextType>(null!);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>('onboarding');
  const [buyerTab, setBuyerTabState] = useState<BuyerTab>('home');
  const [artisanTab, setArtisanTabState] = useState<ArtisanTab>('dashboard');
  const [overlay, setOverlay] = useState<OverlayScreen | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedArtisanId, setSelectedArtisanId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [following, setFollowing] = useState<string[]>(['a3']);
  const [notifications] = useState(4);
  const [newlyPublished, setNewlyPublished] = useState(false);

  const setMode = (m: Mode) => setModeState(m);
  const setBuyerTab = (t: BuyerTab) => setBuyerTabState(t);
  const setArtisanTab = (t: ArtisanTab) => setArtisanTabState(t);

  const openOverlay = (screen: OverlayScreen, opts?: { productId?: string; artisanId?: string }) => {
    if (opts?.productId) setSelectedProductId(opts.productId);
    if (opts?.artisanId) setSelectedArtisanId(opts.artisanId);
    setOverlay(screen);
  };

  const closeOverlay = () => {
    setOverlay(null);
  };

  const addToCart = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId);
      if (existing) return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(i => i.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(productId);
    setCartItems(prev => prev.map(i => i.productId === productId ? { ...i, quantity } : i));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const toggleFollow = (artisanId: string) => {
    setFollowing(prev =>
      prev.includes(artisanId) ? prev.filter(id => id !== artisanId) : [...prev, artisanId]
    );
  };

  const value: AppContextType = {
    mode, buyerTab, artisanTab, overlay,
    selectedProductId, selectedArtisanId,
    cartItems, wishlist, following, notifications, newlyPublished,
    setMode, setBuyerTab, setArtisanTab,
    openOverlay, closeOverlay,
    addToCart, removeFromCart, updateQuantity,
    toggleWishlist, toggleFollow,
    setNewlyPublished,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

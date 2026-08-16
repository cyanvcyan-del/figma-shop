import React, { createContext, useContext, useState, useCallback } from "react";
import { Product } from "../data/mockData";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  addresses: Address[];
}

export interface Address {
  id: number;
  title: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  isDefault: boolean;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: number[];
  user: User | null;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  cartTotal: number;
  cartCount: number;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, phone: string, password: string) => boolean;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const mockUser: User = {
  id: 1,
  name: "علی محمدی",
  email: "ali.mohammadi@gmail.com",
  phone: "09121234567",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
  addresses: [
    {
      id: 1,
      title: "خانه",
      province: "تهران",
      city: "تهران",
      address: "خیابان ولیعصر، نبش سهروردی، پلاک ۴۲، واحد ۸",
      postalCode: "1588684411",
      isDefault: true,
    },
    {
      id: 2,
      title: "محل کار",
      province: "تهران",
      city: "تهران",
      address: "میدان آرژانتین، خیابان الوند، شماره ۱۲",
      postalCode: "1514643111",
      isDefault: false,
    },
  ],
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([2, 5]);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = useCallback((product: Product, quantity = 1, color?: string, size?: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.selectedColor === color && i.selectedSize === size
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.selectedColor === color && i.selectedSize === size
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isInWishlist = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const login = useCallback((email: string, _password: string): boolean => {
    if (email && _password.length >= 4) {
      setUser({ ...mockUser, email });
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name: string, email: string, phone: string, _password: string): boolean => {
    if (name && email && phone && _password.length >= 6) {
      setUser({ ...mockUser, name, email, phone });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateUser = useCallback((data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : prev));
  }, []);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        user,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartTotal,
        cartCount,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}

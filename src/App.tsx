import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS, Product } from './data/products';
import {
  MYSTERY_BOX_PRODUCT,
  loadCheckoutOpenState,
  loadLastCheckout,
} from './data/mysteryBox';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { CollectionSection } from './components/CollectionSection';
import { MysteryBoxSection } from './components/MysteryBoxSection';
import { PhilosophySection } from './components/PhilosophySection';
import { AboutSection } from './components/AboutSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { Footer } from './components/Footer';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(() =>
    Boolean(loadCheckoutOpenState() && loadLastCheckout())
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(
    null
  );

  const searchableProducts = useMemo(
    () => [...PRODUCTS, MYSTERY_BOX_PRODUCT],
    []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (!isTyping && e.key === '/' && !isCartOpen && !inspectedProduct) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, inspectedProduct]);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#171A18] text-[#F3F0E8]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main>
        <HeroSection
          featuredProduct={PRODUCTS[0]}
          secondaryProduct={PRODUCTS[1]}
          onInspectProduct={setInspectedProduct}
        />

        <MarqueeBanner />

        <CollectionSection
          products={PRODUCTS}
          onInspectProduct={setInspectedProduct}
          onAddToCart={(product) => handleAddToCart(product, 1)}
        />

        <MysteryBoxSection
          onInspectProduct={setInspectedProduct}
          onAddToCart={(product) => handleAddToCart(product, 1)}
        />

        <PhilosophySection />

        <AboutSection />
      </main>

      <Footer />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={searchableProducts}
        onSelectProduct={setInspectedProduct}
      />
    </div>
  );
}

export default App;

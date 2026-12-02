import { useState } from 'react';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OrderDrawer, type CartItem } from './components/OrderDrawer';
import { ScrollBottleStage } from './components/ScrollBottleStage';
import type { IngredientTheme, OrderProductId } from './data/tishYogurtData';

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'contact'>('home');

  const [orderOpen, setOrderOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleNavigateHome = () => {
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenContact = () => {
    setActiveView('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQuantity = (productId: OrderProductId, quantity: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, quantity);
      const exists = prev.some((item) => item.productId === productId);
      if (nextQty === 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      if (exists) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: nextQty } : item
        );
      }
      return [...prev, { productId, quantity: nextQty }];
    });
  };

  const handleAddTrioPack = () => {
    const flavors: IngredientTheme[] = ['vanilla', 'strawberry', 'banana'];
    setCart((prev) => {
      const updated = [...prev];
      for (const flavor of flavors) {
        const index = updated.findIndex((item) => item.productId === flavor);
        if (index >= 0) {
          updated[index] = {
            ...updated[index],
            quantity: updated[index].quantity + 1,
          };
        } else {
          updated.push({ productId: flavor, quantity: 1 });
        }
      }
      return updated;
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF4EF] text-[#231B16]">
      <Navbar
        onNavigateHome={handleNavigateHome}
        onOpenInquiry={handleOpenContact}
      />

      <main>
        {activeView === 'contact' ? (
          <ContactPage onBackHome={handleNavigateHome} />
        ) : (
          <ScrollBottleStage
            onOpenInquiry={() => handleOpenContact()}
            onOpenOrder={() => setOrderOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenContact={handleOpenContact}
      />

      <OrderDrawer
        isOpen={orderOpen}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onAddTrioPack={handleAddTrioPack}
        onClearCart={() => setCart([])}
        onClose={() => setOrderOpen(false)}
      />
    </div>
  );
}

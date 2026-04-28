import { useState } from "react";
import Navbar from "./components/Navbar";
import MenuCard from "./components/Menucard";
import CartSidebar from "./components/CartSidebar";
import menuItems from "./components/menuData";

export default function App() {
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);

    const drinks = menuItems.filter(item => item.category === "Drinks");
    const food = menuItems.filter(item => item.category === "Food");

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    function handleAdd(item) {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
        setCartOpen(true);
    }

    function handleIncrease(id) {
        setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i));
    }

    function handleDecrease(id) {
        setCart(prev => {
            const item = prev.find(i => i.id === id);
            if (item.quantity === 1) return prev.filter(i => i.id !== id);
            return prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
        });
    }

    function handleClear() {
        setCart([]);
    }

    return (
        <div className="min-h-screen bg-[#F4FFC3]">
            <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

            <main className="max-w-6xl mx-auto px-8 py-12">
                <h2 className="text-4xl font-bold text-[#5D8736] text-center mb-12">Our Menu</h2>

                {/* Drinks */}
                <section className="mb-12">
                    <h3 className="text-2xl font-bold text-[#5D8736] border-b-2 border-[#809D3C] pb-2 mb-6">Drinks</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {drinks.map(item => (
                            <MenuCard key={item.id} item={item} onAdd={handleAdd} />
                        ))}
                    </div>
                </section>

                {/* Food */}
                <section>
                    <h3 className="text-2xl font-bold text-[#5D8736] border-b-2 border-[#809D3C] pb-2 mb-6">Food</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {food.map(item => (
                            <MenuCard key={item.id} item={item} onAdd={handleAdd} />
                        ))}
                    </div>
                </section>
            </main>

            <CartSidebar
                cart={cart}
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onClear={handleClear}
            />
        </div>
    );
}
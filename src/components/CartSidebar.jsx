export default function CartSidebar({ cart, isOpen, onClose, onIncrease, onDecrease, onClear }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 h-full w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-350 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                
                {/* Header */}
                <div className="bg-[#5D8736] text-[#F4FFC3] px-6 py-5 flex justify-between items-center">
                    <h3 className="text-xl font-bold">Your Cart ({totalItems})</h3>
                    <button onClick={onClose} className="text-2xl hover:opacity-70 transition">✕</button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
                    {cart.length === 0 ? (
                        <p className="text-gray-400 text-center mt-12">Your cart is empty</p>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-gray-50 rounded-xl p-4">
                                <div>
                                    <h4 className="text-[#5D8736] font-semibold">{item.name}</h4>
                                    <p className="text-gray-400 text-sm">${item.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => onDecrease(item.id)}
                                        className="bg-[#5D8736] text-white w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#809D3C] transition text-lg"
                                    >−</button>
                                    <span className="font-bold text-gray-700 w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => onIncrease(item.id)}
                                        className="bg-[#5D8736] text-white w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#809D3C] transition text-lg"
                                    >+</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-5 border-t border-gray-200 flex flex-col gap-3">
                    <div className="flex justify-between text-lg font-bold text-[#5D8736]">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={onClear}
                        className="w-full bg-gray-200 text-gray-600 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
                    >
                        Clear Cart
                    </button>
                    <button className="w-full bg-[#5D8736] text-[#F4FFC3] py-3 rounded-lg hover:bg-[#809D3C] transition font-semibold">
                        Checkout
                    </button>
                </div>
            </div>
        </>
    );
}
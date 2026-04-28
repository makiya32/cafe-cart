export default function Navbar({ cartCount, onCartOpen }) {
    return (
        <nav className="bg-[#5D8736] px-8 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="text-[#F4FFC3] text-2xl font-bold">Green Cafe</div>
            <button
                onClick={onCartOpen}
                className="flex items-center gap-2 border-2 border-[#F4FFC3] text-[#F4FFC3] px-4 py-2 rounded-full hover:bg-[#F4FFC3] hover:text-[#5D8736] transition"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Your Cart
                <span className="bg-[#F4FFC3] text-[#5D8736] rounded-full px-2 py-0.5 text-sm font-bold">
                    {cartCount}
                </span>
            </button>
        </nav>
    );
}
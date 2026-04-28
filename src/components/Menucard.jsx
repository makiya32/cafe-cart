export default function MenuCard({ item, onAdd }) {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-md flex flex-col">
            <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <h4 className="text-[#5D8736] font-bold text-lg mb-1">{item.name}</h4>
                <p className="text-gray-500 text-sm flex-1 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                    <span className="text-[#809D3C] font-bold text-base">
                        ${item.price.toFixed(2)}
                    </span>
                    <button
                        onClick={() => onAdd(item)}
                        className="bg-[#5D8736] text-[#F4FFC3] px-4 py-1.5 rounded-lg text-sm hover:bg-[#809D3C] transition"
                    >
                        + Add
                    </button>
                </div>
            </div>
        </div>
    );
}
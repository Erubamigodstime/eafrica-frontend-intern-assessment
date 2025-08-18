interface ProductItem {
  id?: number;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

interface OrderSummaryProps {
  fullName: string;
  address: string;
  products: ProductItem[];
  total: number;
  onConfirm?: () => void;
}

export default function OrderSummary({ fullName, address, products, total, onConfirm }: OrderSummaryProps) {
  return (
    <div className="max-w-md w-full bg-zinc-900 rounded-2xl shadow-lg border border-zinc-700 p-6 text-white mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Order Summary</h2>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-400">Name:</span>
          <span className="font-medium">{fullName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Address:</span>
          <span className="font-medium">{address}</span>
        </div>
      </div>

      <div className="space-y-4 mb-4">
        {products.map((item, index) => (
          <div key={index} className="flex justify-between items-center bg-zinc-800 rounded-lg p-3">
            <div className="flex items-center space-x-3">
              {item.image && <img src={item.image} alt={item.title} className="w-12 h-12 object-contain rounded-md" />}
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
              </div>
            </div>
            <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between border-t border-zinc-700 pt-3 mt-3 mb-4">
        <span className="text-gray-400 font-semibold">Total:</span>
        <span className="font-bold text-lg">${total.toFixed(2)}</span>
      </div>

      {onConfirm && (
        <button
          onClick={onConfirm}
          className="w-full bg-white hover:bg-gray-300 transition-colors rounded-xl py-3 font-semibold text-black cursor-pointer"
        >
          Confirm Order
        </button>
      )}
    </div>
  );
}

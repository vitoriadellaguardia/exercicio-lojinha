import { IconeFechar, IconeMais, IconeMenos } from './Icones';

export default function ItemCarrinho({ item, onRemover, onAumentar, onDiminuir }) {
  const precoTotalItem = (item.price * item.quantity).toFixed(2);

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
      <div className="flex-1">
        <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
        <div className="flex items-center gap-4 mt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={onDiminuir}
              className="w-5 h-5 border border-pink-400 rounded-full flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors text-pink-600"
            >
              <IconeMenos size={10} />
            </button>
            <span className="text-pink-600 font-semibold min-w-[20px] text-center">{item.quantity}</span>
            <button
              onClick={onAumentar}
              className="w-5 h-5 border border-pink-600 rounded-full flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors text-pink-600"
            >
              <IconeMais size={10} />
            </button>
          </div>
          <span className="text-gray-500 text-sm">@ ${item.price.toFixed(2)}</span>
          <span className="font-semibold text-gray-900 text-sm">${precoTotalItem}</span>
        </div>
      </div>
      <button
        onClick={onRemover}
        className="ml-3 w-5 h-5 border border-gray-400 rounded-full flex items-center justify-center hover:border-pink-600 hover:text-pink-600 transition-colors"
        aria-label={`Remove ${item.name} from cart`}
      >
        <IconeFechar />
      </button>
    </div>
  );
}
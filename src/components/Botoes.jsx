import { IconeCarrinho, IconeMais, IconeMenos } from './Icones';

// Botão para adicionar ao carrinho (quando quantidade = 0)
export const BotaoAdicionarCarrinho = ({ onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap- bg-pink-300 hover:bg-pink-400 text-white px-6 py-2 rounded-full transition-colors duration-200 font-semibold"
  >
    <IconeCarrinho />
    Adicione ao carrinho
  </button>
);

// Botão circular para aumentar quantidade
export const BotaoMais = ({ onClick }) => (
  <button
    onClick={onClick}
    className="w-5 h-5 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-fuchsia-400 transition-colors"
    aria-label="Increase quantity"
  >
    <IconeMais />
  </button>
);

// Botão circular para diminuir quantidade
export const BotaoMenos = ({ onClick }) => (
  <button
    onClick={onClick}
    className="w-5 h-5 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-red-600 transition-colors"
    aria-label="Decrease quantity"
  >
    <IconeMenos />
  </button>
);

// Controle de quantidade (botão + número + botão)
export const ControleQuantidade = ({ quantity, onIncrease, onDecrease }) => (
  <div className="flex items-center gap-3 bg-pink-400 text-white px-4 py-2 rounded-full">
    <BotaoMenos onClick={onDecrease} />
    <span className="font-semibold min-w-[20px] text-center">{quantity}</span>
    <BotaoMais onClick={onIncrease} />
  </div>
);

// Botão principal que decide qual mostrar (Add to Cart ou Controle)
export const BotaoQuantidade = ({ quantity, onIncrease, onDecrease }) => {
  if (quantity === 0) {
    return <BotaoAdicionarCarrinho onClick={onIncrease} />;
  }

  return (
    <ControleQuantidade
      quantity={quantity}
      onIncrease={onIncrease}
      onDecrease={onDecrease}
    />
  );
};

// Botão de confirmar pedido
export const BotaoConfirmarPedido = ({ onClick, disabled = false }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className="w-full bg-pink-400 hover:bg-fuchsia-500 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-full font-semibold transition-colors duration-200"
  >
    Comprar
  </button>
);
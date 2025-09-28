import { BotaoQuantidade } from './Botoes';

export default function CardDeProduto({ 
  produto, 
  quantidade, 
  onAumentar, 
  onDiminuir 
}) {
  const temQuantidade = quantidade > 0;

  return (
    <div className={`bg-white rounded-lg overflow-hidden transition-all duration-200 ${
      temQuantidade ? 'ring-2 ring-pink-600' : ''
    }`}>
      <div className="relative">
        <img
          src={produto.image}
          alt={produto.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 z-10">
          <BotaoQuantidade
            quantity={quantidade}
            onIncrease={onAumentar}
            onDecrease={onDiminuir}
          />
        </div>
      </div>
      <div className="p-4 pt-8">
        <p className="text-gray-500 text-sm mb-1">{produto.category}</p>
        <h3 className="font-semibold text-gray-900 mb-1">{produto.name}</h3>
        <p className="text-pink-400 font-semibold">${produto.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
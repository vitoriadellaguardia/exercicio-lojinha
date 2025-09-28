import { useState } from 'react';
import CardDeProduto from './components/CardDeProduto';
import ItemCarrinho from './components/ItemCarrinho';
import { BotaoConfirmarPedido } from './components/Botoes';
import { IconeCarrinhoVazio } from './components/Icones';

export default function App() {
  // ============ DADOS DOS PRODUTOS ============
  const dessertData = [
    {
      id: 1,
      name: "Blush coral",
      category: "Blush",
      price: 60,
      image: "https://kyliecosmetics.com/cdn/shop/files/KJC_HB_25_CheekyMood_Stylized_800x.jpg?v=1747339652"
    },
    {
      id: 2,
      name: "Dupla de Rímel",
      category: "Rímel", 
      price: 7.00,
      image: "https://kyliecosmetics.com/cdn/shop/files/v2_Kylash-_SE_-Brown_Bundle_1_88425e9a-7a12-4ddb-a677-f2c8e898891b_800x.jpg?v=1753130940"
    },
    {
      id: 3,
      name: "Lip Combo",
      category: "Lábios",
      price: 8.00,
      image: "https://kyliecosmetics.com/cdn/shop/products/vusdip6f2lnly0iw8mfg_800x.jpg?v=1676341873"
    },
    {
      id: 4,
      name: "Trio hidratante labial",
      category: "Lábios",
      price: 5.50,
      image: "https://kyliecosmetics.com/cdn/shop/files/KJC_HOLIDAY_25_TintedButterBalmSet_Stylized_130ceac3-b9ef-4c09-87f0-82d92eef42b0_800x.jpg?v=1758895279"
    },
    {
      id: 5,
      name: "Combo Iluminador + Paleta",
      category: "Paletas",
      price: 4.00,
      image: "https://kyliecosmetics.com/cdn/shop/files/v1a_Cosmic-2.0-Summer-Collection_Bundle_1_359edc11-e0a5-47ae-96b8-2a7847a4926d_800x.jpg?v=1748877513"
    },
    {
      id: 6,
      name: "Batom Líquido",
      category: "Lábios",
      price: 5.00,
      image: "https://kyliecosmetics.com/cdn/shop/products/o1wkzgeek2kacqesamkp_800x.jpg?v=1676327715"
    }
  ];

  // ============ ESTADO DO CARRINHO ============
  const [carrinho, setCarrinho] = useState([]);

  // ============ FUNÇÕES DO CARRINHO ============
  const obterQuantidadePorId = (produtoId) => {
    const item = carrinho.find(item => item.id === produtoId);
    return item ? item.quantity : 0;
  };

  const adicionarAoCarrinho = (produto) => {
    setCarrinho(carrinhoAnterior => {
      const itemExistente = carrinhoAnterior.find(item => item.id === produto.id);
      
      if (itemExistente) {
        return carrinhoAnterior.map(item =>
          item.id === produto.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...carrinhoAnterior, { ...produto, quantity: 1 }];
      }
    });
  };

  const diminuirQuantidade = (produtoId) => {
    setCarrinho(carrinhoAnterior => {
      const itemExistente = carrinhoAnterior.find(item => item.id === produtoId);
      
      if (itemExistente && itemExistente.quantity > 1) {
        return carrinhoAnterior.map(item =>
          item.id === produtoId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return carrinhoAnterior.filter(item => item.id !== produtoId);
      }
    });
  };

  const removerDoCarrinho = (produtoId) => {
    setCarrinho(carrinhoAnterior => 
      carrinhoAnterior.filter(item => item.id !== produtoId)
    );
  };

  const obterTotalItens = () => {
    return carrinho.reduce((soma, item) => soma + item.quantity, 0);
  };

  const obterPrecoTotal = () => {
    return carrinho.reduce((soma, item) => soma + (item.price * item.quantity), 0);
  };

  const limparCarrinho = () => {
    setCarrinho([]);
  };

  // ============ EVENT HANDLERS ============
  const adicionarProduto = (produtoId) => {
    const produto = dessertData.find(p => p.id === produtoId);
    if (produto) {
      adicionarAoCarrinho(produto);
    }
  };

  const confirmarPedido = () => {
    const total = obterPrecoTotal();
    alert(`Order confirmed! Total: $${total.toFixed(2)}`);
    limparCarrinho();
  };

  // ============ COMPONENTES INTERNOS ============
  const CarrinhoVazio = () => (
    <div className="text-center py-8">
      <div className="w-32 h-32 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
        <IconeCarrinhoVazio />
      </div>
      <p className="text-gray-500">Seus itens adicionados aparecerão aqui</p>
    </div>
  );

  const Carrinho = () => {
    const totalItens = obterTotalItens();
    const precoTotal = obterPrecoTotal();

    return (
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl font-bold text-pink-600 mb-6">
          Seu carrinho ({totalItens})
        </h2>
        
        {totalItens === 0 ? (
          <CarrinhoVazio />
        ) : (
          <>
            <div className="space-y-1 mb-6">
              {carrinho.map((item) => (
                <ItemCarrinho
                  key={item.id}
                  item={item}
                  onRemover={() => removerDoCarrinho(item.id)}
                  onAumentar={() => adicionarProduto(item.id)}
                  onDiminuir={() => diminuirQuantidade(item.id)}
                />
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg">Valor Total</span>
                <span className="text-2xl font-bold">${precoTotal.toFixed(2)}</span>
              </div>

              <BotaoConfirmarPedido onClick={confirmarPedido} />
            </div>
          </>
        )}
      </div>
    );
  };

  // ============ RENDER PRINCIPAL ============
  return (
    <div className="min-h-screen bg-rose-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Seção de Produtos */}
          <div className="lg:col-span-3">
            <h1 className="text-4xl font-bold text-pink-900 mb-8">Lojinha da Vit</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {dessertData.map((produto) => (
                <CardDeProduto
                  key={produto.id}
                  produto={produto}
                  quantidade={obterQuantidadePorId(produto.id)}
                  onAumentar={() => adicionarProduto(produto.id)}
                  onDiminuir={() => diminuirQuantidade(produto.id)}
                />
              ))}
            </div>
          </div>

          {/* Seção do Carrinho */}
          <div className="lg:col-span-1">
            <Carrinho />
          </div>
        </div>
      </div>
    </div>
  );
}
// Ícone de Carrinho
export const IconeCarrinho = ({ size = 16, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 16 16" 
    fill="currentColor"
    className={className}
  >
    <path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM7 5a1 1 0 0 1 2 0v2h2a1 1 0 1 1 0 2H9v2a1 1 0 1 1-2 0V9H5a1 1 0 0 1 0-2h2V5z"/>
  </svg>
);

// Ícone de Plus/Mais
export const IconeMais = ({ size = 12, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 12 12" 
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <path d="M6 1v10M1 6h10"/>
  </svg>
);

// Ícone de Minus/Menos
export const IconeMenos = ({ size = 12, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 12 12" 
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <path d="M1 6h10"/>
  </svg>
);

// Ícone de Fechar/X
export const IconeFechar = ({ size = 10, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 10 10" 
    fill="currentColor"
    className={className}
  >
    <path d="M1 1l8 8M1 9l8-8"/>
  </svg>
);

// Ícone de Carrinho Vazio
export const IconeCarrinhoVazio = ({ size = 48, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="#ccc"
    className={className}
  >
    <path d="M17 32c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM35 32c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM17.05 19l2.2-5h15.5c.75 0 1.36-.61 1.36-1.36 0-.75-.61-1.36-1.36-1.36H18.53L16.16 6H12c-.83 0-1.5.67-1.5 1.5S11.17 9 12 9h2.16l1.39 3.18v.01L17.05 16H38c.83 0 1.5.67 1.5 1.5S38.83 19 38 19H17.05z"/>
  </svg>
);
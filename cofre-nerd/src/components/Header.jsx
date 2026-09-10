import { useSelector } from "react-redux";

const Header = () => {
  const items = useSelector((state) => state.cart.items);

  const totalItens = items.length;
  const totalValor = items.reduce((soma, item) => soma + item.preco, 0);

  return (
    <div className="header">
      <h1>🃏 Cofre Nerd</h1>
      <div className="cart-info">
        Carrinho: {totalItens} item(ns) - R$ {totalValor.toFixed(2)}
      </div>
    </div>
  );
};

export default Header;

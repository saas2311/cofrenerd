import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice.js";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="cart-box">
      <h2>Seu Carrinho</h2>
      {items.length === 0 && <p>O carrinho está vazio.</p>}
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.nome} - R$ {item.preco.toFixed(2)}
          </li>
        ))}
      </ul>
      {items.length > 0 && (
        <button onClick={() => dispatch(clearCart())}>Limpar Carrinho</button>
      )}
    </div>
  );
};

export default Cart;

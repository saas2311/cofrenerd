import { useDispatch } from "react-redux";
import { addItem } from "../features/cart/cartSlice.js";

const ProductList = ({ produtos }) => {
  const dispatch = useDispatch();

  const handleComprar = (produto) => {
    dispatch(addItem(produto));
  };

  return (
    <div className="product-grid">
      {produtos.map((produto) => (
        <div className="product-card" key={produto.id}>
          <img src={produto.imagem} alt={produto.nome} />
          <h3>{produto.nome}</h3>
          <p>R$ {produto.preco.toFixed(2)}</p>
          <button onClick={() => handleComprar(produto)}>Comprar</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

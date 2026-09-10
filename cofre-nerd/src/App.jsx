import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";

const App = () => {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const buscarProdutos = async () => {
      setLoading(true);
      setError(null);

      try {
        // GET usando Axios (conversão automática para JSON em response.data)
        const response = await axios.get(
          "https://pokeapi.co/api/v2/pokemon?limit=12"
        );

        // Para cada pokémon buscamos os detalhes (nome + imagem) e
        // transformamos em uma "carta" com preço fictício.
        const detalhes = await Promise.all(
          response.data.results.map((p) => axios.get(p.url))
        );

        const cartas = detalhes.map((res) => {
          const pokemon = res.data;
          return {
            id: pokemon.id,
            nome: pokemon.name,
            imagem: pokemon.sprites.front_default,
            preco: Number((pokemon.id * 1.5 + 9.9).toFixed(2)),
          };
        });

        setProdutos(cartas);
      } catch (err) {
        setError("Não foi possível carregar as cartas. Tente novamente mais tarde.");
      } finally {
        setLoading(false);
      }
    };

    buscarProdutos();
  }, []);

  return (
    <div>
      <Header />
      <div className="container">
        <h2>Cartas Disponíveis</h2>

        {loading && <p>Carregando cartas...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && <ProductList produtos={produtos} />}

        <Cart />
      </div>
    </div>
  );
};

export default App;

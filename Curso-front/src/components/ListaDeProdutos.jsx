import { useState, useEffect } from "react";
import { API_URL } from "../config";

function ListaDeProdutos({ aoSelecionarProduto, versaoLista }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const produtosOrdenados = [...produtos].sort((a, b) => a.preco - b.preco);

  useEffect(() => {
    async function carregarProdutos() {
      setCarregando(true);

      const params = new URLSearchParams();
      if (busca) params.set("busca", busca);
      if (categoria) params.set("categoria", categoria);

      const resposta = await fetch(`${API_URL}/produtos?${params.toString()}`);
      const json = await resposta.json();
      setProdutos(json.dados);
      setCarregando(false);
    }
    carregarProdutos();
  }, [busca, categoria, versaoLista]);

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar produto..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Todas as categorias</option>
        <option value="eletronicos">Eletrônicos</option>
        <option value="roupas">Roupas</option>
        <option value="livros">Livros</option>
      </select>

      <button
        onClick={() => {
          (setBusca(""), setCategoria(""));
        }}
      >
        Limpar Filtos
      </button>
      <br />
      <small>Produtos encontrados: {produtos.length}</small>

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        <ul>
          {produtosOrdenados.map((produto) => (
            <li
              key={produto.id}
              onClick={() => aoSelecionarProduto(produto.id)}
            >
              {produto.nome} — R$ {produto.preco.toFixed(2)} — {produto.estoque}
              {produto.estoque < 10 ? ": ESTOQUE BAIXO ⚠️" : ""}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaDeProdutos;

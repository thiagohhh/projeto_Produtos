import { useState, useEffect } from "react";
import { API_URL } from "../config";

function ProdutoDetalhe({ produtoId, aoVoltar }) {
  const [produto, setProduto] = useState(null);
  const [erro, setErro] = useState(false)
  useEffect(() => {
    async function carregarProduto() {
      const resposta = await fetch(`${API_URL}/produtos/${produtoId}`);
        if(!resposta.ok){
      return  setErro(true)
      }
      const json = await resposta.json();
      setProduto(json);

    
    }
    carregarProduto();
  }, [produtoId]);

  if (!produto) return <p>Carregando produto...</p>;
  if(erro) return <p>Produto não encontrado</p>

  return (
    <div>
      <button onClick={aoVoltar}>← Voltar</button>
      <h2>{produto.nome}</h2>
      <p>Categoria: {produto.categoria}</p>
      <p>Preço: R$ {produto.preco}</p>
      <p>Estoque: {produto.estoque}</p>
    </div>
  );
}

export default ProdutoDetalhe;

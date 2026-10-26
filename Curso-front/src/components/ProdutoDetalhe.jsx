import { useState, useEffect } from "react";
import { API_URL } from "../config";

function ProdutoDetalhe({ produtoId, aoVoltar, token, aoAtualizar }) {
  const [produto, setProduto] = useState(null);
  const [erro, setErro] = useState(false);
  const [editando, setEditando] = useState(false);
  const [formNome, setFormNome] = useState(produto?.nome ?? "");
  const [formPreco, setFormPreco] = useState(produto?.preco ?? "");
  const [formCategoria, setFormCategoria] = useState(produto?.categoria ?? "");
  const [formEstoque, setFormEstoque] = useState(produto?.estoque ?? "");
  useEffect(() => {
    async function carregarProduto() {
      const resposta = await fetch(`${API_URL}/produtos/${produtoId}`);
      if (!resposta.ok) {
        return setErro(true);
      }
      const json = await resposta.json();
      setProduto(json);
    }
    carregarProduto();
  }, [produtoId]);

  async function ajustarEstoque(novoEstoque) {
    const resposta = await fetch(`http:localhost:3000/produtos/${produto.id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ estoque: novoEstoque }),
    });

    if (!resposta.ok) {
      const erro = await resposta.json();
      alert(erro.mensagem);
      return;
    }

    const atualizando = await resposta.json();
    setProduto(atualizando);
    setEditando(false);
    aoAtualizar();
  }

  async function revmoveProduto() {
    const confirmar = window.confirm(
      `Remover ${produto.nome} ? Esta ação não poderá ser desfeita!`,
    );
    if (!confirmar) {
      const resposta = await fetch(
        `http:localhost:3000/produtos/${produto.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!resposta.ok) {
        const erro = await resposta.json();
        alert(erro.mensagem);
        return;
      }

      aoVoltar();
    }
  }

  async function salvarEdicao(e) {
    e.preventDefault();

    const resposta = await fetch(
      `http://localhost:3000/produtos/${produto.id}`,
      {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nome: formNome,
          preco: Number(formPreco),
          categoria: formCategoria,
          estoque: Number(formEstoque),
        }),
      },
    );

    if (!resposta.ok) {
      const erro = await resposta.json();
      alert(erro.mensagem);
      return;
    }

    const atualizado = await resposta.json();
    setProduto(atualizado);

    setEditando(false);
    aoAtualizar();
  }

  if (!produto) return <p>Carregando produto...</p>;
  if (erro) return <p>Produto não encontrado</p>;

  return (
    <>
      {!editando ? (
        <div>
          <button onClick={aoVoltar}>← Voltar</button>
          <h2>{produto.nome}</h2>
          <p>Categoria: {produto.categoria}</p>
          <p>Preço: R$ {produto.preco}</p>
          <p>Estoque: {produto.estoque}</p>
          <br />
          <button onClick={() => setEditando(true)}>EDITAR</button>
        </div>
      ) : (
        <div>
          <form onSubmit={salvarEdicao}>
            <input
              type="text"
              value={formNome}
              onChange={(e) => {
                setFormNome(e.target.value);
              }}
              placeholder="Nome do Produto"
            />
            <input
              type="number"
              value={formPreco}
              onChange={(e) => {
                setFormPreco(e.target.value);
              }}
              placeholder="Preço do Produto"
            />
            <input
              type="text"
              value={formCategoria}
              onChange={(e) => {
                setFormCategoria(e.target.value);
              }}
              placeholder="Categoria do Produto"
            />
            <input
              type="number"
              value={formEstoque}
              onChange={(e) => {
                setFormEstoque(e.target.value);
              }}
              placeholder="Estoque do Produto"
            />

            <button type="submit">Salvar</button>
          </form>

          <button onClick={() => ajustarEstoque(produto.estoque)}>+10</button>
          <br />
          <button onClick={revmoveProduto}>Remover</button>
        </div>
      )}
    </>
  );
}

export default ProdutoDetalhe;

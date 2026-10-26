import { useState } from "react";

function FormularioProduto({ token, aoCriar }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estoque, setEstoque] = useState("");
  const [enviado, setEnviando] = useState(false);


  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true)
    try {
      const resposta = await fetch("http://localhost:3000/produtos", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nome,
          preco: Number(preco),
          categoria,
          estoque: Number(estoque),
        }),
      });
      if (!resposta.ok) {
        const erro = await resposta.json();
        alert(erro.mensagem);
        return;
      }
      setNome("");
      setPreco("");
      setCategoria("");
      setEstoque("");

      aoCriar()
      console.log(resposta.status);

    } finally {
        setEnviando(false)
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <input
        type="text"
        placeholder="Categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />
      <input
        type="number"
        placeholder="Estoque"
        value={estoque}
        onChange={(e) => setEstoque(e.target.value)}
      />
      <button type="submit" disabled={enviado}>Cadastrar</button>
    </form>
  );
}

export default FormularioProduto;
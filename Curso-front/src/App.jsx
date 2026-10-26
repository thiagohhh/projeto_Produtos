import { useState } from "react";
import ListaDeProdutos from "./components/ListaDeProdutos";
import ProdutoDetalhe from "./components/ProdutoDetalhe";
import LoginAdmin from "./components/LoginAdmin";
import FormularioProduto from "./components/FormularioProduto";

function App() {
  const [produtoSelecionadoId, setProdutoSelecionadoId] = useState(null);
  const [token, setToken] = useState(null);
  const [versaoLista, setVersaoLista] = useState(0);

  function recarregarLista() {
    setVersaoLista((v) => v + 1);
  }

  if (produtoSelecionadoId) {
    return (
      <ProdutoDetalhe
        produtoId={produtoSelecionadoId}
        aoVoltar={() => setProdutoSelecionadoId(null)}
        token={token}
        aoAtualizar={recarregarLista}
      />
    );
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      {!token && <LoginAdmin aoLogar={setToken} />}
      {token && <FormularioProduto token={token} />}
      <h1>Catálogo do curso</h1>
      <ListaDeProdutos
        aoSelecionarProduto={setProdutoSelecionadoId}
        versaoLista={versaoLista}
      />
    </div>
  );
}

export default App;

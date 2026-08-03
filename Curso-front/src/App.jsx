import { useState } from "react";
import ListaDeProdutos from "./components/ListaDeProdutos";
import ProdutoDetalhe from "./components/ProdutoDetalhe";
import LoginAdmin from "./components/LoginAdmin";
import FormularioProduto from "./components/FormularioProduto";

function App() {
  const [produtoSelecionadoId, setProdutoSelecionadoId] = useState(null);

  if (produtoSelecionadoId) {
    return (
      <ProdutoDetalhe
        produtoId={produtoSelecionadoId}
        aoVoltar={() => setProdutoSelecionadoId(null)}
      />
    );
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Catálogo do curso</h1>
      <ListaDeProdutos aoSelecionarProduto={setProdutoSelecionadoId} />
    </div>
  );
  // const [ token, setToken] = useState(null)
  
  // return(
  //  <div>
  //   {!token && <LoginAdmin aoLogar={setToken}/>}
  //   {token && <FormularioProduto token={token}/>}
  //  </div>
   
  // )
}

export default App;

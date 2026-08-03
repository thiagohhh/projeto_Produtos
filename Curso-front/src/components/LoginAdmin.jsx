import { useState } from "react";

function LoginAdmin({ aoLogar }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro(null);

    const resposta = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-type": "application/json" 
      }, 
      body: JSON.stringify({ email, senha }),
    });

    if (!resposta.ok) {
      setErro("Email ou Senha inválidos");
      return;
    }

    const json = await resposta.json();

    aoLogar(json.token);
    console.log(json);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="passaword"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <button type="submit">Entrar</button>
      {erro && <p>{erro}</p>}
    </form>
  );
}

export default LoginAdmin;



import { useState } from "react";
 
function getClassificacao(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25)   return "Peso normal";
  if (imc < 30)   return "Sobrepeso";
  if (imc < 35)   return "Obesidade Grau I";
  if (imc < 40)   return "Obesidade Grau II";
  return "Obesidade Grau III";
}
 
export default function IMC() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso]     = useState("");
  const [resultado, setResultado] = useState(null);
 
  function calcular() {
    const h = parseFloat(altura.replace(",", "."));
    const p = parseFloat(peso.replace(",", "."));
    if (!h || !p || h <= 0 || p <= 0) return alert("Preencha altura e peso corretamente.");
    const imc = p / (h * h);
    setResultado({ imc: imc.toFixed(2), classificacao: getClassificacao(imc) });
  }
 
  return (
    <div style={{ maxWidth: 360, margin: "60px auto", fontFamily: "Arial, sans-serif", padding: "0 16px" }}>
      <h2 style={{ textAlign: "center", marginBottom: 24 }}>Calculadora de IMC</h2>
 
      <label>Altura (m)</label>
      <input
        type="text"
        placeholder="Ex: 1.75"
        value={altura}
        onChange={e => setAltura(e.target.value)}
        style={{ display: "block", width: "100%", padding: 8, marginBottom: 12, fontSize: 16 }}
      />
 
      <label>Peso (kg)</label>
      <input
        type="text"
        placeholder="Ex: 70"
        value={peso}
        onChange={e => setPeso(e.target.value)}
        style={{ display: "block", width: "100%", padding: 8, marginBottom: 16, fontSize: 16 }}
      />
 
      <button
        onClick={calcular}
        style={{ width: "100%", padding: 10, fontSize: 16, cursor: "pointer", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6 }}
      >
        Calcular
      </button>
 
      {resultado && (
        <div style={{ marginTop: 24, textAlign: "center", padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
          <p style={{ fontSize: 20 }}>IMC: <strong>{resultado.imc}</strong></p>
          <p style={{ fontSize: 18 }}>Classificação: <strong>{resultado.classificacao}</strong></p>
        </div>
      )}
    </div>
  );
}
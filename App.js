import { useState } from "react";

export default function App() {
  const [numberOne, setNumberOne] = useState("");
  const [numberTwo, setNumberTwo] = useState("");
  const [result, setResult] = useState("0");
  const [operation, setOperation] = useState("");

  function getNumbers() {
    const a = parseFloat(numberOne);
    const b = parseFloat(numberTwo);
    return { a, b, valid: !isNaN(a) && !isNaN(b) };
  }

  function add() {
    const { a, b, valid } = getNumbers();
    if (!valid) return alert("Ingresa dos números válidos");
    setOperation(`${a} + ${b} =`);
    setResult(String(a + b));
  }

  function subtract() {
    const { a, b, valid } = getNumbers();
    if (!valid) return alert("Ingresa dos números válidos");
    setOperation(`${a} - ${b} =`);
    setResult(String(a - b));
  }

  function multiply() {
    const { a, b, valid } = getNumbers();
    if (!valid) return alert("Ingresa dos números válidos");
    setOperation(`${a} × ${b} =`);
    setResult(String(a * b));
  }

  function divide() {
    const { a, b, valid } = getNumbers();
    if (!valid) return alert("Ingresa dos números válidos");
    if (b === 0) return alert("No se puede dividir entre cero");
    setOperation(`${a} ÷ ${b} =`);
    setResult(String(a / b));
  }

  function clearCalculator() {
    setNumberOne("");
    setNumberTwo("");
    setResult("0");
    setOperation("");
  }

  return (
    <div style={s.safeArea}>
      <div style={s.background}>
        <div style={s.phone}>
          <div style={s.speaker} />

          <p style={s.title}>Mini Calculadora</p>
          <p style={s.subtitle}>React + Web</p>

          <div style={s.screen}>
            <p style={s.operationText}>{operation || "Resultado"}</p>
            <p style={s.resultText}>{result}</p>
          </div>

          <div style={s.inputsContainer}>
            <input
              style={s.input}
              placeholder="Número 1"
              value={numberOne}
              onChange={(e) => setNumberOne(e.target.value)}
              type="number"
            />
            <input
              style={s.input}
              placeholder="Número 2"
              value={numberTwo}
              onChange={(e) => setNumberTwo(e.target.value)}
              type="number"
            />
          </div>

          <div style={s.buttonsGrid}>
            <button style={s.button} onClick={add}>+</button>
            <button style={s.button} onClick={subtract}>-</button>
            <button style={s.button} onClick={multiply}>×</button>
            <button style={s.button} onClick={divide}>÷</button>
          </div>

          <button style={s.clearButton} onClick={clearCalculator}>
            Limpiar
          </button>

          <p style={s.helpText}>
            Escribe dos números y selecciona una operación
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  safeArea: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#020617",
    fontFamily: "system-ui, sans-serif",
  },

  background: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  phone: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#0f172a",
    borderRadius: 42,
    padding: 22,
    border: "8px solid #1e293b",
    boxShadow: "0 0 40px rgba(0,0,0,0.5)",
  },

  speaker: {
    width: 90,
    height: 8,
    backgroundColor: "#334155",
    borderRadius: 20,
    margin: "0 auto 28px auto",
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    margin: "0 0 6px 0",
  },

  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    margin: "0 0 22px 0",
  },

  screen: {
    backgroundColor: "#020617",
    borderRadius: 24,
    padding: 22,
    marginBottom: 22,
    border: "1px solid #334155",
  },

  operationText: {
    color: "#38bdf8",
    fontSize: 16,
    marginBottom: 10,
  },

  resultText: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "right",
  },

  inputsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    marginBottom: 22,
  },

  input: {
    backgroundColor: "white",
    color: "#0f172a",
    fontSize: 18,
    borderRadius: 14,
    padding: "12px 16px",
    border: "none",
  },

  buttonsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    marginBottom: 18,
  },

  button: {
    height: 70,
    borderRadius: 16,
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
  },

  clearButton: {
    width: "100%",
    backgroundColor: "#ef4444",
    color: "white",
    padding: "14px 0",
    borderRadius: 16,
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: 14,
  },

  helpText: {
    color: "#94a3b8",
    textAlign: "center",
    fontSize: 13,
    margin: 0,
  },
};
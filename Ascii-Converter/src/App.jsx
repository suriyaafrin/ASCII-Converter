import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [asciiCode, setAsciiCode] = useState("");

  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);

    const result = value
      .split("") // FIXED
      .map((char) => char.charCodeAt(0))
      .join(" ");

    setAsciiCode(result);
  };

  const handleAscii = (e) => {
    const value = e.target.value;
    setAsciiCode(value);

    const result = value
      .split(" ")
      .map((num) => String.fromCharCode(Number(num)))
      .join("");

    setText(result);
  };

  const clearAll = () => {
    setText("");
    setAsciiCode("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>ASCII Converter</h1>
        <p className="subtitle">Text ⇄ ASCII</p>

        <input
          type="text"
          placeholder="Enter Text"
          value={text}
          onChange={handleTextChange}
        />

        <div className="arrow">⇅</div>

        <input
          type="text"
          placeholder="Enter ASCII..."
          value={asciiCode}
          onChange={handleAscii}
        />

        <button onClick={clearAll}>Clear</button>

        {text && (
          <table>
            <thead>
              <tr>
                <th>Char</th>
                <th>ASCII</th>
              </tr>
            </thead>
            <tbody>
              {text.split("").map((c, i) => (
                <tr key={i}>
                  <td>{c === " " ? "SPACE" : c}</td>
                  <td>{c.charCodeAt(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
export default App;
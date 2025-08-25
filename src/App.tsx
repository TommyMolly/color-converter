import { useState, ChangeEvent } from "react";
import "./App.css";

export default function App() {
  const [hex, setHex] = useState<string>(""); // с #
  const [rgb, setRgb] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase();

    if (value && !value.startsWith("#")) {
      value = "#" + value;
    }

    if (value.length > 7) value = value.slice(0, 7);

    setHex(value);

    if (value.length === 7) {
      const isValid = /^#[0-9A-F]{6}$/.test(value);
      if (isValid) {
        const r = parseInt(value.slice(1, 3), 16);
        const g = parseInt(value.slice(3, 5), 16);
        const b = parseInt(value.slice(5, 7), 16);
        setRgb(`rgb(${r}, ${g}, ${b})`);
        setError(false);
      } else {
        setRgb("");
        setError(true);
      }
    } else {
      setRgb("");
      setError(false);
    }
  };

  return (
    <div
      className="container"
      style={{ backgroundColor: rgb || "#f0f0f0" }}
    >
      <h1>Конвертер цветов</h1>
      <input
        type="text"
        value={hex}
        onChange={handleChange}
        placeholder="#RRGGBB"
        maxLength={7}
      />
      <div className="result">
        {error && <span className="error">Ошибка</span>}
        {!error && rgb && <span>{rgb}</span>}
      </div>
    </div>
  );
}

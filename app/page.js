'use client';
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const handleSomar = () => setResultado(Number(num1) + Number(num2));
  const handleSubtrair = () => setResultado(Number(num1) - Number(num2));
  const handleMultiplicar = () => setResultado(Number(num1) * Number(num2));
  const handleDividir = () => setResultado(Number(num1) / Number(num2));

  return (
    <div className={styles.template}>
      <main className={styles.main}>
        <label htmlFor="calculadora" className={styles.title}>
          Calculadora
        </label>
        
        <input 
          type="number" 
          id="number1" 
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="0"
          className={styles.input}
        />
        <input 
          type="text"
          id="number2" 
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="0"
          className={styles.input}
        />
        
        <div className={styles.buttonContainer}>
          <button type="button" className={styles.button} onClick={handleSomar}>+</button>
          <button type="button" className={styles.button} onClick={handleSubtrair}>-</button>
          <button type="button" className={styles.button} onClick={handleMultiplicar}>×</button>
          <button type="button" className={styles.button} onClick={handleDividir}>÷</button>
        </div>

        {resultado !== null && (
          <div className={styles.result}>
            <p>{resultado}</p>
          </div>
        )}
      </main>
    </div>
  );
}
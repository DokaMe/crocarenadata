import React from "react";
import "./worker.css";
import { Link } from "react-router-dom";

function Worker() {
  return (
    <div className="page">
      
      <Link to="/" className="back-btn">← Назад</Link>

      
      <div className="top-buttons">
        <button className="rounded-btn" type="button" onClick={() => alert('Статистика')}>Посмотреть статистику обратной связи</button>
      </div>

      
      <input
        type="text"
        className="input-field"
        placeholder="Задайте свой вопрос"
      />
    </div>
  );
}


export default Worker;

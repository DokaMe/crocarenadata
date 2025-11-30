import React from "react";
import "./client.css";
import { Link } from "react-router-dom";

function Client() {
  return (
    <div className="page">
      <Link to="/" className="back-btn">← Назад</Link>

      <div className="top-buttons">
        <Link className="rounded-btn" to="/support">Оставить обратную связь</Link>
        <button className="rounded-btn" type="button" onClick={() => alert('Статус заказа')}>Статус заказа</button>
      </div>

      <input
        type="text"
        className="input-field"
        placeholder="Задайте свой вопрос"
      />
    </div>
  );
}



export default Client;

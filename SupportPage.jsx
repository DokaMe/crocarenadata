import React from "react";
import "./support.css";
import "./client.css";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from "react-dom/client";
import Worker from "./worker.jsx";
import Client from "./client.jsx";

function Support() {
  return (
    <div className="page">
      
      <h1 className="title">Техническая поддержка</h1>

      <div className="top-buttons">
        <Link className="rounded-btn" to="/client">Портал для заказчиков</Link>

        <button
          className="rounded-btn"
          type="button"
          onClick={() => alert('Купить поддержку')}
        >
          Купить поддержку
        </button>
      </div>

      <div className="bottom-btn">
        <Link className="rounded-btn" to="/worker">Портал для сотрудников</Link>
      </div>

    </div>
  );
}
const root2El = document.getElementById("root2");
if (root2El) {
  createRoot(root2El).render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Support />} />
        <Route path="/client" element={<Client />} />
        <Route path="/worker" element={<Worker />} />
      </Routes>
    </BrowserRouter>
  );
}
export default Support;

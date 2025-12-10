// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Stagiaires from "./pages/Stagiaires";
import Absences from "./pages/Absences";
import Navbar from "./components/Navbar";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Stagiaires />} />
        <Route path="/absences" element={<Absences />} />
      </Routes>
    </>
  );
}

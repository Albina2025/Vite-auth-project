import React from "react";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Result from "./pages/Result";
import ProtectedRoute from "./router/ProtectedRoute";
import Layout from "./components/Layout/Layout";


export default function App() {
  return (
    <>
    <Routes>
      <Route  element={<Layout />}>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/result" element={<ProtectedRoute><Result /></ProtectedRoute>} />
      </Route>
    </Routes>

    </>
  );
}
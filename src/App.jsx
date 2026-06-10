import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import ZaalInfo from "./pages/Zaal";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ReserveringSuccesvol from "./pages/Reservering";
import Logout from "./pages/Logout";
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/zaal/:id" element={<ZaalInfo />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        <Route
          path="/reservering-succesvol"
          element={<ReserveringSuccesvol />}
        />
      </Routes>
    </>
  );
}

export default App;
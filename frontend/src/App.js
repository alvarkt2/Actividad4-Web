import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import Metaverso from "./pages/Metaverso";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/metaverso" element={<Metaverso />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
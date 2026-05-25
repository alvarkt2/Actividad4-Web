import { createContext, useState } from "react";

export const LibrosContext = createContext();

export function LibrosProvider({ children }) {
  const [libros, setLibros] = useState([
    { id: 1, titulo: "El renacuajo paseador" },
    { id: 2, titulo: "Rinrín Renacuajo" },
  ]);

  const agregarLibro = (titulo) => {
    const nuevo = {
      id: Date.now(),
      titulo,
    };

    setLibros([...libros, nuevo]);
  };

  const eliminarLibro = (id) => {
    setLibros(libros.filter((libro) => libro.id !== id));
  };

  return (
    <LibrosContext.Provider value={{ libros, agregarLibro, eliminarLibro }}>
      {children}
    </LibrosContext.Provider>
  );
}
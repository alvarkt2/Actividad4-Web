import { createContext, useEffect, useState } from "react";

import API from "../services/api";

export const LibroContext = createContext();

export function LibroProvider({ children }) {

    const [libros, setLibros] = useState([]);

    useEffect(() => {

        obtenerLibros();

    }, []);

    const obtenerLibros = async () => {

        try {

            const response = await API.get("/libros");

            setLibros(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const guardarLibro = async (libro) => {

        try {

            await API.post("/libros", libro);

            obtenerLibros();

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <LibroContext.Provider
            value={{
                libros,
                guardarLibro
            }}
        >

            {children}

        </LibroContext.Provider>
    );
}
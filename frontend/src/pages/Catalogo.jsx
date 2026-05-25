import {
  useReducer,
  useState,
  useEffect,
  useContext,
  useRef,
} from "react";

import { LibrosContext } from "../context/LibrosContext";

import {
  getLibros,
  createLibro,
  deleteLibro,
  updateLibro,
} from "../services/apiLibros";


function reducer(state, action) {

  switch (action.type) {

    case "CARGAR_API":
      return action.payload;

    case "AGREGAR":
      return [
        ...state,
        action.payload,
      ];

    case "ELIMINAR":
      return state.filter(
        (libro) =>
          String(libro.id) !== String(action.payload)
      );

    case "ACTUALIZAR":
      return state.map((libro) =>
        String(libro.id) === String(action.payload.id)
          ? action.payload
          : libro
      );

    default:
      return state;
  }
}

/* =========================
   COMPONENTE
========================= */

function Catalogo() {

  /* =========================
     CONTEXT API
  ========================= */

  const { agregarLibro: agregarGlobal } =
    useContext(LibrosContext);

  /* =========================
     REDUCER
  ========================= */

  const [libros, dispatch] = useReducer(
    reducer,
    []
  );

  /* =========================
     CREATE STATES
  ========================= */

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] =
    useState("");

  /* =========================
     UPDATE STATES
  ========================= */

  const [editId, setEditId] =
    useState(null);

  const [editTitulo, setEditTitulo] =
    useState("");

  const [
    editDescripcion,
    setEditDescripcion,
  ] = useState("");

  /* =========================
     EVITAR DOBLE CARGA
  ========================= */

  const cargado = useRef(false);

  /* =========================
     CARGAR LIBROS
  ========================= */

  useEffect(() => {

    if (cargado.current) return;

    cargado.current = true;

    cargarLibros();

  }, []);

  const cargarLibros = async () => {

    try {

      const data = await getLibros();

      const formateados = data.map(
        (item) => ({
          id: item.id,
          titulo: item.nombre,
          descripcion: item.descripcion,
        })
      );

      dispatch({
        type: "CARGAR_API",
        payload: formateados,
      });

    } catch (error) {

      console.error(
        "Error cargando libros:",
        error
      );

    }
  };

  /* =========================
     CREATE
  ========================= */

  const agregarLibro = async () => {

    if (
      titulo.trim() === "" ||
      descripcion.trim() === ""
    ) {
      return;
    }

    try {

      await createLibro({
        nombre: titulo,
        descripcion: descripcion,
      });

      await cargarLibros();

      agregarGlobal(titulo);

      setTitulo("");
      setDescripcion("");

    } catch (error) {

      console.error(
        "Error agregando libro:",
        error
      );

    }
  };

  /* =========================
     DELETE
  ========================= */

  const eliminarLibro = async (id) => {

    try {

      await deleteLibro(id);

      dispatch({
        type: "ELIMINAR",
        payload: id,
      });

    } catch (error) {

      console.error(
        "Error eliminando libro:",
        error
      );

    }
  };

  /* =========================
     EDIT MODE
  ========================= */

  const iniciarEdicion = (libro) => {

    setEditId(libro.id);

    setEditTitulo(libro.titulo);

    setEditDescripcion(
      libro.descripcion
    );
  };

  /* =========================
     UPDATE
  ========================= */

  const guardarEdicion = async (id) => {

    try {

      await updateLibro(id, {
        nombre: editTitulo,
        descripcion: editDescripcion,
      });

      dispatch({
        type: "ACTUALIZAR",
        payload: {
          id,
          titulo: editTitulo,
          descripcion: editDescripcion,
        },
      });

      setEditId(null);

    } catch (error) {

      console.error(
        "Error actualizando libro:",
        error
      );

    }
  };

  /* =========================
     UI
  ========================= */

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>
        📚 Catálogo Rafael Pombo
      </h1>

      <p style={styles.subtitle}>
        Plataforma interactiva de literatura infantil
      </p>

      {/* FORM */}

      <div style={styles.form}>

        <input
          type="text"
          placeholder="Título del libro"
          value={titulo}
          onChange={(e) =>
            setTitulo(e.target.value)
          }
          style={styles.input}
        />

        <textarea
          placeholder="Descripción del libro"
          value={descripcion}
          onChange={(e) =>
            setDescripcion(e.target.value)
          }
          style={styles.textarea}
        />

        <button
          onClick={agregarLibro}
          style={styles.button}
        >
          Agregar Libro
        </button>

      </div>

      {/* GRID */}

      <div style={styles.grid}>

        {libros.map((libro) => (

          <div
            key={libro.id}
            style={styles.card}
          >

            {editId === libro.id ? (

              <>

                <input
                  value={editTitulo}
                  onChange={(e) =>
                    setEditTitulo(
                      e.target.value
                    )
                  }
                  style={styles.input}
                />

                <textarea
                  value={editDescripcion}
                  onChange={(e) =>
                    setEditDescripcion(
                      e.target.value
                    )
                  }
                  style={styles.textarea}
                />

                <button
                  onClick={() =>
                    guardarEdicion(
                      libro.id
                    )
                  }
                  style={styles.button}
                >
                  Guardar Cambios
                </button>

              </>

            ) : (

              <>

                <h2 style={styles.cardTitle}>
                  📖 {libro.titulo}
                </h2>

                <p style={styles.cardText}>
                  {libro.descripcion}
                </p>

                <div style={styles.buttons}>

                  <button
                    onClick={() =>
                      iniciarEdicion(
                        libro
                      )
                    }
                    style={styles.editBtn}
                  >
                    Editar
                  </button>

                  <button
                    onClick={() =>
                      eliminarLibro(
                        libro.id
                      )
                    }
                    style={styles.deleteBtn}
                  >
                    Eliminar
                  </button>

                </div>

              </>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

/* =========================
   ESTILOS UX
========================= */

const styles = {

  container: {
    padding: "50px 30px",
    background:
      "linear-gradient(135deg, #eef7ff, #ffffff)",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },

  title: {
    textAlign: "center",
    fontSize: "48px",
    color: "#0d6efd",
    marginBottom: "10px",
    fontWeight: "bold",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: "18px",
    marginBottom: "40px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "600px",
    margin: "0 auto 40px auto",
  },

  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },

  textarea: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    minHeight: "100px",
    fontSize: "16px",
  },

  button: {
    padding: "14px",
    background:
      "linear-gradient(135deg, #0d6efd, #3d8bfd)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "25px",
    maxWidth: "1300px",
    margin: "0 auto",
  },

  card: {
    backgroundColor: "white",
    borderRadius: "22px",
    padding: "25px",
    boxShadow:
      "0 8px 25px rgba(0,0,0,0.08)",
  },

  cardTitle: {
    color: "#0d6efd",
    marginBottom: "15px",
  },

  cardText: {
    color: "#666",
    lineHeight: "1.6",
    marginTop: "15px",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },

  editBtn: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#ffc107",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  deleteBtn: {
    flex: 1,
    padding: "10px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },

};

export default Catalogo;
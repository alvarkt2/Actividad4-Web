import { Link } from "react-router-dom";

function Inicio() {
  return (
    <div style={styles.container}>

      {/* HERO */}
      <div style={styles.hero}>
        <h1 style={styles.title}>📚 Proyecto Metaverso Educativo</h1>

        <p style={styles.subtitle}>
          Una experiencia interactiva donde la literatura infantil de Rafael Pombo
          se combina con tecnología, React y un metaverso 3D.
        </p>

        <Link to="/metaverso" style={styles.button}>
          🌐 Ir al Metaverso
        </Link>
      </div>

      {/* CARDS */}
      <div style={styles.grid}>

        <div style={styles.card}>
          <h3>📖 Catálogo de Libros</h3>
          <p>Explora cuentos infantiles y gestiona contenido dinámico.</p>
          <Link to="/catalogo" style={styles.link}>
            Ver catálogo →
          </Link>
        </div>

        <div style={styles.card}>
          <h3>🌐 Metaverso</h3>
          <p>Accede a la experiencia inmersiva en Spatial.</p>
          <Link to="/metaverso" style={styles.link}>
            Entrar →
          </Link>
        </div>
     

      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "linear-gradient(135deg, #e6f4ff, #ffffff)",
    minHeight: "80vh",
  },

  hero: {
    textAlign: "center",
    marginBottom: "40px",
  },

  title: {
    fontSize: "38px",
    color: "#0d6efd",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    maxWidth: "700px",
    margin: "0 auto",
    color: "#555",
    lineHeight: "1.6",
  },

  button: {
    display: "inline-block",
    marginTop: "20px",
    padding: "12px 20px",
    backgroundColor: "#0d6efd",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },

  link: {
    display: "inline-block",
    marginTop: "10px",
    color: "#0d6efd",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Inicio;
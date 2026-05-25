function Metaverso() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌐 Metaverso Educativo</h1>

      <p style={styles.text}>
        Bienvenido al Metaverso Educativo inspirado en Rafael Pombo.
        Aquí podrás explorar una experiencia interactiva en 3D donde la
        literatura, la tecnología y la creatividad se unen.
      </p>

      <div style={styles.card}>
        <h2>Acceder al Metaverso</h2>

        <p>
          Haz clic en el botón para ingresar a la experiencia inmersiva:
        </p>

        <a
          href="https://www.spatial.io/s/Rafael-Pombo-2025-67d95dc72460e6d15a923c4c?share=936781753253879781"
          target="_blank"
          rel="noreferrer"
          style={styles.button}
        >
          Entrar al Metaverso
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    background: "linear-gradient(135deg, #e0f7ff, #f5faff)",
    minHeight: "80vh",
  },
  title: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#0d6efd",
  },
  text: {
    fontSize: "18px",
    maxWidth: "700px",
    margin: "0 auto 30px",
    lineHeight: "1.6",
  },
  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "15px",
    maxWidth: "500px",
    margin: "0 auto",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  button: {
    display: "inline-block",
    marginTop: "15px",
    padding: "12px 20px",
    backgroundColor: "#0d6efd",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Metaverso;
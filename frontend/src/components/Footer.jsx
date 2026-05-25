function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        🚀 Proyecto Metaverso Educativo - UNIMINUTO
      </p>

      <p style={styles.subtext}>
        © {new Date().getFullYear()} - Todos los derechos reservados
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#0d6efd",
    color: "white",
    textAlign: "center",
    padding: "20px",
    marginTop: "40px",
  },
  text: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "bold",
  },
  subtext: {
    margin: 0,
    fontSize: "14px",
    opacity: 0.9,
  },
};

export default Footer;
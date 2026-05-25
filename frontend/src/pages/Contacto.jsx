function Contacto() {

    return (

        <div className="container mt-5">

            <h2>Contacto</h2>

            <form>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Nombre"
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Correo"
                />

                <button className="btn btn-success">
                    Enviar
                </button>

            </form>

        </div>

    );
}

export default Contacto;
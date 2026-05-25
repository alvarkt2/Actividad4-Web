import { useEffect } from "react";

function Home() {

    useEffect(() => {

        console.log("Página cargada");

    }, []);

    return (

        <div className="container mt-5">

            <h1>Fundación Rafael Pombo</h1>

        </div>

    );
}

export default Home;
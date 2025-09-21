
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import adoptaImg from "../assets/img/adopta.avif";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#f8f5f0", minHeight: "100vh" }}>
      <Navbar />

      <header
        className="d-flex flex-column align-items-center justify-content-center text-center py-5"
        style={{ background: "#fffdf9" }}
      >
        <img
          src={adoptaImg}
          alt="Adopción de mascotas"
          className="img-fluid rounded shadow-sm mb-4"
          style={{ maxWidth: "600px" }}
        />
        <h1 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
          Conecta con tu futuro mejor amigo
        </h1>
        <p className="lead mb-4" style={{ color: "#5c4634" }}>
          Descubre animales en adopción y las protector@s más cercanas.
        </p>
        <button
          className="btn btn-lg btn-dark rounded-pill px-4"
          onClick={() => navigate("/login")}
        >
          Ver animales
        </button>
      </header>

    <section className="container py-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div
              className="card shadow-sm border-0 h-100"
              style={{ background: "#fffdf9" }}
            >
              <div className="card-body">
                <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                  <i className="bi bi-heart-fill me-2"></i>Adopta
                </h5>
                <p>
                  Encuentra perros, gatos y otros animales esperando un hogar.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div
              className="card shadow-sm border-0 h-100"
              style={{ background: "#fffdf9" }}
            >
              <div className="card-body">
                <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                  <i className="bi bi-house-heart-fill me-2"></i>Protectoras
                </h5>
                <p>Conecta directamente con protector@s de tu ciudad.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div
              className="card shadow-sm border-0 h-100"
              style={{ background: "#fffdf9" }}
            >
              <div className="card-body">
                <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                  <i className="bi bi-people-fill me-2"></i>Solidaridad
                </h5>
                <p>Apoya la labor de asociaciones que salvan vidas cada día.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center py-5" style={{ background: "#fffdf9" }}>
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>
            Nuestro impacto
          </h2>
          <div className="row">
            <div className="col-md-4">
              <h3 className="fw-bold" style={{ color: "#7b5e44" }}>+500</h3>
              <p>Mascotas adoptadas</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold" style={{ color: "#7b5e44" }}>+50</h3>
              <p>Protectoras registradas</p>
            </div>
            <div className="col-md-4">
              <h3 className="fw-bold" style={{ color: "#7b5e44" }}>+1000</h3>
              <p>Usuarios activos</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="fw-bold text-center mb-4" style={{ color: "#7b5e44" }}>
          Historias de adopción
        </h2>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p>
                  “Gracias a AnimalsWorld encontré a Max, un perrito adorable que
                  ahora forma parte de mi familia.”
                </p>
                <p className="fw-bold mb-0">— Laura, Madrid</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p>
                  “La experiencia fue muy sencilla y rápida. Adopté a Luna y no
                  puedo estar más feliz.”
                </p>
                <p className="fw-bold mb-0">— Carlos, Sevilla</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p>
                  “Me encanta cómo conectan a las personas con las protectoras,
                  es una gran labor solidaria.”
                </p>
                <p className="fw-bold mb-0">— Marta, Valencia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center py-5" style={{ background: "#e9dfd3" }}>
        <h2 className="fw-bold mb-3" style={{ color: "#5c4634" }}>
          ¿Listo para cambiar una vida?
        </h2>
        <p className="lead mb-4" style={{ color: "#5c4634" }}>
          Regístrate o explora nuestros animales disponibles y encuentra a tu
          nuevo compañero.
        </p>
        <button
          className="btn btn-lg btn-dark rounded-pill px-4"
          onClick={() => navigate("/login")}
        >
          Empezar ahora
        </button>
      </section>

      <Footer />
    </div>
  );
}

export default Home;

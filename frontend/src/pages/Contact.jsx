import { useState, useMemo } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  
  const API_URL = useMemo(() => import.meta.env.VITE_API_URL, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    try {
      const res = await axios.post(`${API_URL}api/contact`, formData);

      if (res.data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Error enviando:", err.response?.data || err.message);
      setStatus("error");
    }
  };

  return (
    <div style={{ background: "#f8f5f0", minHeight: "100vh" }}>
      <Navbar />

      
      <header className="text-center py-5" style={{ background: "#fffdf9" }}>
        <h1 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
          Contáctanos
        </h1>
        <p className="lead" style={{ color: "#5c4634" }}>
          Estamos aquí para ayudarte. Si tienes preguntas o problemas, ¡escríbenos!
        </p>
      </header>

      <section className="container py-5">
        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="row g-3">
              <div className="col-12">
                <div className="card shadow-sm border-0 h-100" style={{ background: "#fffdf9" }}>
                  <div className="card-body">
                    <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                      <i className="bi bi-envelope-fill me-2"></i>Soporte rápido
                    </h5>
                    <p>Escríbenos a nuestro correo y te contestaremos lo antes posible.</p>
                    <p className="fw-semibold">support@animalsworld.com</p>
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="card shadow-sm border-0 h-100" style={{ background: "#fffdf9" }}>
                  <div className="card-body">
                    <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>Problemas técnicos
                    </h5>
                    <p>
                      Si la aplicación no funciona como esperas, intenta cerrar sesión y volver a
                      entrar. Si el problema persiste, envíanos un mensaje con detalles.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="card shadow-sm border-0 h-100" style={{ background: "#fffdf9" }}>
                  <div className="card-body">
                    <h5 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
                      <i className="bi bi-question-circle-fill me-2"></i>Ayuda general
                    </h5>
                    <p>
                      ¿No sabes cómo adoptar o cómo registrarte como protectora? Escríbenos y te
                      guiaremos paso a paso.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm border-0 p-4" style={{ background: "#fffdf9" }}>
              <h4 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>
                Envíanos un mensaje
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Asunto</label>
                  <input
                    type="text"
                    className="form-control"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mensaje</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-dark w-100">
                  Enviar mensaje
                </button>
              </form>

              {status === "success" && (
                <p className="text-success mt-3 text-center">
                Tu mensaje ha sido enviado correctamente. ¡Gracias por contactarnos!
                </p>
              )}
              {status === "error" && (
                <p className="text-danger mt-3 text-center">
                  ❌ Error al enviar el mensaje. Intenta nuevamente.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;

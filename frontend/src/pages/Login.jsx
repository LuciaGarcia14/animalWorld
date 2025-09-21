import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    protectoraSecret: "",
  });

  const navigate = useNavigate();
  
  const API_URL = useMemo(() => import.meta.env.VITE_API_URL.replace(/\/$/, ""), []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        await axios.post(`${API_URL}/api/auth/register`, formData);
        alert("Registro exitoso, ahora puedes iniciar sesión");
        setIsRegister(false);
      } else {
        const res = await axios.post(`${API_URL}/api/auth/login`, {
        email: formData.email,
        password: formData.password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Login exitoso");

        if (res.data.user.role === "protectora") {
          navigate("/dashboard-protectora");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      console.error("Error en login:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Error en el proceso");
    }
  };

  return (
    <div style={{ background: "#f8f5f0", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <div className="container flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <div className="col-md-6">
          <div className="card shadow border-0" style={{ background: "#fffdf9" }}>
            <div className="card-body p-4">
              <h3 className="text-center mb-4 fw-bold" style={{ color: "#7b5e44" }}>
                {isRegister ? "Crear cuenta" : "Iniciar sesión"}
              </h3>
              <form onSubmit={handleSubmit}>
                {isRegister && (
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
                )}

                <div className="mb-3">
                  <label className="form-label">Email</label>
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
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {isRegister && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Rol</label>
                      <select
                        className="form-select"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                      >
                        <option value="user">Usuario</option>
                        <option value="protectora">Protectora</option>
                      </select>
                    </div>

                    {formData.role === "protectora" && (
                      <div className="mb-3">
                        <label className="form-label">
                          Clave especial de Protectora
                        </label>
                        <input
                          type="password"
                          className="form-control"
                          name="protectoraSecret"
                          value={formData.protectoraSecret}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    )}
                  </>
                )}

                <button type="submit" className="btn btn-dark w-100 rounded-pill">
                  {isRegister ? "Registrarse" : "Iniciar sesión"}
                </button>
              </form>

              <div className="text-center mt-3">
                <button
                  className="btn btn-link text-decoration-none"
                  style={{ color: "#7b5e44" }}
                  onClick={() => setIsRegister(!isRegister)}
                >
                  {isRegister
                    ? "¿Ya tienes cuenta? Inicia sesión"
                    : "¿No tienes cuenta? Regístrate aquí"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Login;

import { useEffect, useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const API_URL = import.meta.env.VITE_API_URL.replace(/\/$/, "");

function ProtectoraDashboard() {
  const [animals, setAnimals] = useState([]);
  const [newAnimal, setNewAnimal] = useState({
    name: "",
    species: "",
    age: "",
    description: "",
  });
  const [editingAnimal, setEditingAnimal] = useState(null);

  const [editProfile, setEditProfile] = useState({
    name: "",
    email: "",
    description: "",
    city: "",
  });
  const [activeView, setActiveView] = useState("home");

  const [filterName, setFilterName] = useState("");
  const [filterSpecies, setFilterSpecies] = useState("");

  const [interests, setInterests] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const config = { headers: { Authorization: `Bearer ${token}` } };

        const resProfile = await axios.get(`${API_URL}/api/protectoras/me`, config);
        setEditProfile({
          name: resProfile.data.name,
          email: resProfile.data.email,
          description: resProfile.data.description || "",
          city: resProfile.data.city || "",
          _id: resProfile.data._id,
        });

        const resAnimals = await axios.get(
          `${API_URL}/api/animals/shelter/${resProfile.data._id}`,
          config
        );
        setAnimals(resAnimals.data);
      } catch (err) {
        console.error("Error al cargar datos:", err);
        navigate("/login");
      }
    };

    fetchData();
  }, []); // Removido navigate de las dependencias para evitar bucle infinito

  const handleSubmitAnimal = async (e) => {
    e.preventDefault();
    console.log("Intentando guardar animal...");
    console.log("Datos del animal:", newAnimal);
    
    const token = localStorage.getItem("token");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      // Convertir age a número
      const animalData = {
        name: newAnimal.name,
        species: newAnimal.species,
        age: parseInt(newAnimal.age),
        description: newAnimal.description
      };

      console.log("Datos a enviar:", animalData);
      console.log("URL de la API:", `${API_URL}api/animals`);

      if (editingAnimal) {
        console.log("Editando animal existente...");
        const res = await axios.put(
          `${API_URL}/api/animals/${editingAnimal._id}`,
          animalData,
          config
        );
        console.log("Animal editado:", res.data);
        setAnimals((prev) => prev.map((a) => (a._id === editingAnimal._id ? res.data : a)));
        setEditingAnimal(null);
      } else {
        console.log(" Creando nuevo animal...");
        const res = await axios.post(`${API_URL}/api/animals`, animalData, config);
        console.log("Animal creado:", res.data);
        setAnimals((prev) => [...prev, res.data]);
      }

      setNewAnimal({ name: "", species: "", age: "", description: "" });
      setActiveView("home");
      console.log("Animal guardado exitosamente!");
    } catch (err) {
      console.error("Error al guardar animal:", err);
      console.error("Detalles del error:", err.response?.data);
      console.error("Status del error:", err.response?.status);
      alert(`Error al guardar animal: ${err.response?.data?.error || err.message}`);
    }
  };

  const handleDeleteAnimal = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.delete(`${API_URL}/api/animals/${id}`, config);
      setAnimals((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error("Error al eliminar animal:", err);
    }
  };

  const handleEditAnimal = (animal) => {
    setEditingAnimal(animal);
    setNewAnimal({
      name: animal.name,
      species: animal.species,
      age: animal.age,
      description: animal.description,
    });
    setActiveView("add");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredAnimals = animals.filter(
    (a) =>
      a.name.toLowerCase().includes(filterName.toLowerCase()) &&
      a.species.toLowerCase().includes(filterSpecies.toLowerCase())
  );

  const fetchInterests = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token || !editProfile._id) return;

      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(
        `${API_URL}/api/interests/shelter/${editProfile._id}`,
        config
      );
      setInterests(res.data);
    } catch (err) {
      console.error("Error cargando intereses:", err);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const res = await axios.put(`${API_URL}/api/protectoras/me`, editProfile, config);
      setEditProfile(res.data);
      alert("Perfil actualizado correctamente");
    } catch (err) {
      console.error("Error al actualizar perfil:", err);
      alert("Error al actualizar perfil");
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f8f5f0" }}>
      
      <div
        className="d-flex flex-column flex-shrink-0 p-3"
        style={{ width: "240px", background: "#e9dfd3" }}
      >
        <h4 className="fw-bold text-dark">
          <i className="bi bi-house-heart-fill me-2"></i>Protectora
        </h4>
        <ul className="nav nav-pills flex-column mb-auto mt-4">
          <li className="nav-item mb-2">
            <button
              className={`btn w-100 text-start ${activeView === "home" ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => setActiveView("home")}
            >
              <i className="bi bi-house-fill me-2"></i>Inicio
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`btn w-100 text-start ${activeView === "add" ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => {
                setActiveView("add");
                setEditingAnimal(null);
                setNewAnimal({ name: "", species: "", age: "", description: "" });
              }}
            >
              <i className="bi bi-plus-circle-fill me-2"></i>Añadir Animal
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`btn w-100 text-start ${activeView === "profile" ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => setActiveView("profile")}
            >
              <i className="bi bi-person-circle me-2"></i>Mi Perfil
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`btn w-100 text-start ${activeView === "interests" ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => {
                setActiveView("interests");
                fetchInterests();
              }}
            >
              <i className="bi bi-heart-fill me-2"></i>Intereses
            </button>
          </li>
        </ul>
        <hr />
        <button className="btn btn-outline-danger mt-auto" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
        </button>
      </div>

      <div className="flex-grow-1 p-4">
        {activeView === "home" && (
          <>
            <h3 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>Mis Animales</h3>
            <div className="card p-3 shadow-sm border-0 mb-4" style={{ background: "#fffdf9" }}>
              <h6 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>Filtros</h6>
              <div className="row g-2">
                <div className="col-md-5">
                  <input
                    type="text"
                    list="animal-names"
                    className="form-control"
                    placeholder="Buscar por nombre"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                  />
                  <datalist id="animal-names">
                    {animals.map((a) => (
                      <option key={a._id} value={a.name} />
                    ))}
                  </datalist>
                </div>
                <div className="col-md-5">
                  <input
                    type="text"
                    list="animal-species"
                    className="form-control"
                    placeholder="Buscar por especie"
                    value={filterSpecies}
                    onChange={(e) => setFilterSpecies(e.target.value)}
                  />
                  <datalist id="animal-species">
                    {[...new Set(animals.map((a) => a.species))].map((sp, i) => (
                      <option key={i} value={sp} />
                    ))}
                  </datalist>
                </div>
                <div className="col-md-2 d-grid">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => {
                      setFilterName("");
                      setFilterSpecies("");
                    }}
                  >
                    Limpiar
                  </button>
                </div>
              </div>
            </div>
            <div className="row">
              {filteredAnimals.length > 0 ? (
                filteredAnimals.map((animal) => (
                  <div className="col-md-4 mb-4" key={animal._id}>
                    <div className="card shadow-sm border-0 h-100" style={{ background: "#fffdf9" }}>
                      <div 
                        className="card-img-top" 
                        style={{ 
                          height: "200px", 
                          background: "#f8f5f0", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center",
                          color: "#7b5e44",
                          borderBottom: "1px solid #e9ecef"
                        }}
                      >
                        <div className="text-center">
                          <i className="bi bi-paw" style={{ fontSize: "3rem" }}></i>
                          <div className="mt-2">🐾</div>
                        </div>
                      </div>
                      <div className="card-body d-flex flex-column">
                        <h5 className="fw-semibold">{animal.name}</h5>
                        <p className="mb-1"><strong>Especie:</strong> {animal.species}</p>
                        <p className="mb-1"><strong>Edad:</strong> {animal.age} años</p>
                        <p className="flex-grow-1">{animal.description}</p>
                        <div>
                          <button
                            onClick={() => handleEditAnimal(animal)}
                            className="btn btn-outline-warning btn-sm me-2"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDeleteAnimal(animal._id)}
                            className="btn btn-outline-danger btn-sm"
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No hay animales registrados aún.</p>
              )}
            </div>
          </>
        )}

        {activeView === "add" && (
          <div className="card shadow-sm border-0 p-4" style={{ background: "#fffdf9" }}>
            <h4 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>
              {editingAnimal ? "Editar Animal" : "Añadir Animal"}
            </h4>
            <form onSubmit={handleSubmitAnimal} className="row g-3">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nombre"
                  value={newAnimal.name}
                  onChange={(e) => setNewAnimal({ ...newAnimal, name: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Especie"
                  value={newAnimal.species}
                  onChange={(e) => setNewAnimal({ ...newAnimal, species: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Edad"
                  value={newAnimal.age}
                  onChange={(e) => setNewAnimal({ ...newAnimal, age: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Descripción"
                  value={newAnimal.description}
                  onChange={(e) => setNewAnimal({ ...newAnimal, description: e.target.value })}
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-dark">
                  {editingAnimal ? "Guardar Cambios" : "Añadir"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary ms-2"
                  onClick={() => {
                    setEditingAnimal(null);
                    setNewAnimal({ name: "", species: "", age: "", description: "" });
                    setActiveView("home");
                  }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {activeView === "profile" && (
          <div className="card shadow-sm border-0 p-4" style={{ background: "#fffdf9" }}>
            <h4 className="fw-bold mb-3" style={{ color: "#7b5e44" }}>Editar Perfil</h4>
            <form className="row g-3" onSubmit={handleSaveProfile}>
              <div className="col-md-3">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  value={editProfile.name}
                  onChange={(e) => setEditProfile({ ...editProfile, name: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={editProfile.email}
                  onChange={(e) => setEditProfile({ ...editProfile, email: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Ciudad</label>
                <input
                  type="text"
                  className="form-control"
                  value={editProfile.city}
                  onChange={(e) => setEditProfile({ ...editProfile, city: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Descripción</label>
                <textarea
                  className="form-control"
                  rows="1"
                  value={editProfile.description}
                  onChange={(e) => setEditProfile({ ...editProfile, description: e.target.value })}
                ></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn-dark">Guardar cambios</button>
              </div>
            </form>
          </div>
        )}

        {activeView === "interests" && (
          <div>
            <h3 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>Intereses recibidos</h3>
            {interests.length > 0 ? (
              <div className="row">
                {interests.map((interest) => (
                  <div className="col-md-6 mb-3" key={interest._id}>
                    <div className="card shadow-sm border-0" style={{ background: "#fffdf9" }}>
                      <div className="card-body">
                        <h5 className="fw-semibold">{interest.animal?.name}</h5>
                        <p>
                          <strong>Usuario interesado:</strong> {interest.user?.name} ({interest.user?.email})
                        </p>
                        <p className="text-muted">{interest.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">Aún no hay intereses en tus animales.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProtectoraDashboard;

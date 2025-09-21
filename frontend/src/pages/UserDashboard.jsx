import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import InterestButton from "../components/interestButton";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [shelters, setShelters] = useState([]);
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [animals, setAnimals] = useState([]);
  const [search, setSearch] = useState("");
  const [interests, setInterests] = useState([]);

  const navigate = useNavigate();
  
  const API_URL = useMemo(() => import.meta.env.VITE_API_URL.replace(/\/$/, ""), []);
  const BACKEND_URL = useMemo(() => import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (savedUser) setUser(savedUser);

        const token = localStorage.getItem("token");
        if (!token) return;

        const config = { headers: { Authorization: `Bearer ${token}` } };

        const resUsers = await axios.get(`${API_URL}api/auth/all`, config);
        setShelters(resUsers.data.filter((u) => u.role?.toLowerCase() === "protectora"));

        const resInterests = await axios.get(`${API_URL}api/interests/mine`, config);
        setInterests(resInterests.data);
      } catch (err) {
        console.error("Error cargando datos:", err);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSelectShelter = async (shelter) => {
    try {
      setSelectedShelter(shelter);
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const res = await axios.get(
        `${API_URL}api/animals/shelter/${shelter._id}`,
        config
      );
      setAnimals(res.data);
    } catch (err) {
      console.error("Error cargando animales:", err);
    }
  };

  const filteredShelters = shelters.filter((shelter) =>
    shelter.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex flex-column vh-100" style={{ background: "#f8f5f0" }}>
      <nav
        className="navbar navbar-light px-4 d-flex justify-content-between"
        style={{ background: "#e9dfd3" }}
      >
        <span className="navbar-brand mb-0 h1 fw-bold text-dark">
          Bienvenido {user?.name}
        </span>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i> Cerrar sesión
        </button>
      </nav>

      <div className="flex-grow-1 p-4">
        {!selectedShelter ? (
          <>
            <h3 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>
              Protectoras
            </h3>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Buscar protectora por nombre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="row">
              {filteredShelters.length > 0 ? (
                filteredShelters.map((shelter) => (
                  <div className="col-md-4 mb-3" key={shelter._id}>
                    <div
                      className="card shadow-sm border-0 text-center"
                      style={{
                        background: "#fffdf9",
                        cursor: "pointer",
                        transition: "0.2s",
                      }}
                      onClick={() => handleSelectShelter(shelter)}
                    >
                      <div className="card-body">
                        <h5 className="fw-bold mb-0" style={{ color: "#7b5e44" }}>
                          {shelter.name}
                        </h5>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No se han encontrado protectoras.</p>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              className="btn btn-outline-dark mb-3"
              onClick={() => setSelectedShelter(null)}
            >
              Volver a protector@s
            </button>

            <h3 className="fw-bold mb-4" style={{ color: "#7b5e44" }}>
              Animales en {selectedShelter.name}
            </h3>

            <div className="row">
              {animals.length > 0 ? (
                animals.map((animal) => (
                  <div className="col-md-4 mb-3" key={animal._id}>
                    <div className="card shadow-sm border-0" style={{ background: "#fffdf9" }}>
                      {animal.photo && (
                        <img
                          src={`${BACKEND_URL}${animal.photo}`}
                          alt={animal.name}
                          className="card-img-top"
                          style={{ maxHeight: "200px", objectFit: "cover" }}
                          onError={(e) => {
                            e.target.src = "/placeholder.png";
                          }}
                        />
                      )}
                      <div className="card-body">
                        <h5 className="fw-semibold">{animal.name}</h5>
                        <p><strong>Especie:</strong> {animal.species}</p>
                        <p><strong>Edad:</strong> {animal.age} años</p>
                        <p>{animal.description}</p>

                        <InterestButton
                          animal={animal}
                          shelterId={selectedShelter._id}
                          interests={interests}
                          setInterests={setInterests}
                        />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">
                  Esta protectora no tiene animales registrados.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;

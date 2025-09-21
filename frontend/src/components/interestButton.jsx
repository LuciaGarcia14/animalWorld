import { useState, useMemo, useCallback } from "react";
import axios from "axios";

function InterestButton({ animal, shelterId, interests, setInterests }) {
  const [loading, setLoading] = useState(false);
  
  const API_URL = useMemo(() => import.meta.env.VITE_API_URL, []);

  const interested = interests.some((i) => {
    const id = (i.animal && (i.animal._id || i.animal)) || null;
    return id?.toString() === animal._id;
  });

  const toggleInterest = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return;
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (!interested) {
        const payload = {
          animal: animal._id,
          shelter: shelterId,
          message: `Estoy interesado en ${animal.name}`,
        };
        const res = await axios.post(`${API_URL}/api/interests`, payload, config);

        setInterests((prev) => [...prev, res.data]);
      } else {
        await axios.delete(`${API_URL}/api/interests`, {
          headers: { Authorization: `Bearer ${token}` },
          data: { animal: animal._id },
        });

        setInterests((prev) =>
          prev.filter((i) => {
            const id = (i.animal && (i.animal._id || i.animal)) || null;
            return id?.toString() !== animal._id;
          })
        );
      }
    } catch (err) {
      console.error("Error en toggleInterest:", err);
    } finally {
      setLoading(false);
    }
  }, [animal._id, animal.name, shelterId, interested, API_URL, setInterests]);

  return (
    <button
      className={`btn btn-sm ${interested ? "btn-success" : "btn-outline-primary"}`}
      onClick={toggleInterest}
      disabled={loading}
    >
      {loading
        ? "Enviando..."
        : interested
        ? "Estoy interesado"
        : "No estoy interesado"}
    </button>
  );
}

export default InterestButton;

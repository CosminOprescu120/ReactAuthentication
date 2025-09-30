import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./CardTable.css";

export const CardTable = () => {
  const [cards, setCards] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchCards = async () => {
    try {
      setIsLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/cards", {
        headers: {
          authorization: `${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error("Failed to fetch cards");
      }

      const data = await response.json();
      setCards(data);
    } catch (error) {
      console.error("Error fetching cards:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteCard = async cardId => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/cards/${cardId}`,
        {
          method: "DELETE",
          headers: {
            authorization: `${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error("Failed to delete card");
      }
    } catch (error) {
      console.error("Error deleting card:", error);
      setError("Failed to delete card");
    }
  };

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    const userObj = JSON.parse(userData);
    setUser(userObj); //Username
    fetchCards();
  }, [navigate]);

  return (
    <div className="card-list-container">
      {isLoading && <div className="loading">Loading cards...</div>}
      {error && <div className="error-message">Error: {error}</div>}

      <div className="refresh-button" onClick={fetchCards}>
        refresh
      </div>
      <div className="card-list-columns">
        <table>
          <tr>
            <th>Name</th>
            <th>Number</th>
            <th>Expires</th>
            <th>CVC</th>
            <th>Created At</th>
          </tr>
          {cards.map(card => (
            <tr key={card.id} className="card-column">
              <td>{card.card_name}</td>
              <td>{card.card_number}</td>
              <td>
                {card.exp_mm}/{card.exp_yy}
              </td>
              <td>{card.cvc}</td>
              <td>{new Date(card.created_at).toLocaleDateString()}</td>
              <td>
                <button
                  className="delete-button"
                  onClick={() => deleteCard(card.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
};

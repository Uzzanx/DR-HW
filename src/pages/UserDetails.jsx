import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function fetchUser() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!res.ok) throw new Error("Ошибка загрузки пользователя");

        const data = await res.json();
        if (alive) setUser(data);
      } catch (e) {
        if (alive) setError(e?.message || "Неизвестная ошибка");
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchUser();
    return () => {
      alive = false;
    };
  }, [id]);

  return (
    <section className="details">
      <div className="details__top">
        <Link className="details__back" to="/users">← Назад</Link>
      </div>

      {loading && <div className="details__loading">Загрузка...</div>}

      {!loading && error && <div className="details__error">{error}</div>}

      {!loading && !error && user && (
        <div className="details__card">
          <h1 className="details__title">{user.name}</h1>

          <div className="details__grid">
            <div className="details__item">
              <div className="details__label">ID</div>
              <div className="details__value">{user.id}</div>
            </div>

            <div className="details__item">
              <div className="details__label">Username</div>
              <div className="details__value">{user.username}</div>
            </div>

            <div className="details__item">
              <div className="details__label">Email</div>
              <div className="details__value">{user.email}</div>
            </div>

            <div className="details__item">
              <div className="details__label">Phone</div>
              <div className="details__value">{user.phone}</div>
            </div>

            <div className="details__item">
              <div className="details__label">Website</div>
              <div className="details__value">{user.website}</div>
            </div>

            <div className="details__item">
              <div className="details__label">Company</div>
              <div className="details__value">{user.company?.name}</div>
            </div>

            <div className="details__item">
              <div className="details__label">City</div>
              <div className="details__value">{user.address?.city}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

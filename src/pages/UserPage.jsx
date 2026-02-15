import { useEffect, useState } from "react";
import UserCard from "../components/UserCard.jsx";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Ошибка загрузки списка пользователей");

        const data = await res.json();
        if (alive) setUsers(data);
      } catch (e) {
        if (alive) setError(e?.message || "Неизвестная ошибка");
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchUsers();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="users">
      <h1 className="users__title">Пользователи</h1>

      {loading && <div className="users__loading">Загрузка...</div>}

      {!loading && error && (
        <div className="users__error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="users__grid">
          {users.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      )}
    </section>
  );
}

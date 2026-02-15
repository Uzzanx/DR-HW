import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="user-card__body">
        <h2 className="user-card__name">{user.name}</h2>

        <p className="user-card__row">
          <span className="user-card__label">Username:</span> {user.username}
        </p>
        <p className="user-card__row">
          <span className="user-card__label">Email:</span> {user.email}
        </p>
        <p className="user-card__row">
          <span className="user-card__label">Phone:</span> {user.phone}
        </p>
      </div>

      <Link className="user-card__button" to={`/users/${user.id}`}>
        Подробнее
      </Link>
    </article>
  );
}

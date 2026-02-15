import { Navigate, Route, Routes, Link } from "react-router-dom";
import UserPage from "./pages/UserPage";
import UserDetails from "./pages/UserDetails";

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <div className="container app__header-inner">
          <Link className="app__logo" to="/users">UsersApp</Link>
          <nav className="app__nav">
            <Link className="app__link" to="/users">Пользователи</Link>
          </nav>
        </div>
      </header>

      <main className="app__main">
        <div className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UserPage />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="*" element={<div className="app__notfound">404 — страница не найдена</div>} />
          </Routes>
        </div>
      </main>

      <footer className="app__footer">
        <div className="container app__footer-inner">
          <span className="app__muted">JSONPlaceholder Users • React Router</span>
        </div>
      </footer>
    </div>
  );
}

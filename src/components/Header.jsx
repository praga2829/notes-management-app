import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-icon">N</span> Simple Notes</Link>
      <nav>
        <NavLink to="/" end>All notes</NavLink>
        <Link to="/new" className="new-button">+ New note</Link>
      </nav>
    </header>
  );
}
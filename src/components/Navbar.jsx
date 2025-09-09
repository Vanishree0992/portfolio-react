import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition ${
      isActive ? "bg-blue-600 text-white" : "hover:bg-blue-100"
    }`;

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-blue-600">MyPortfolio</Link>
      <div className="flex gap-4">
        <NavLink to="/" className={linkClasses}>Home</NavLink>
        <NavLink to="/about" className={linkClasses}>About</NavLink>
        <NavLink to="/contact" className={linkClasses}>Contact</NavLink>
      </div>
    </nav>
  );
}

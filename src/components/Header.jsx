import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Velora Store
        </NavLink>
``
        <div>
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? "btn btn-warning me-3" : "btn btn-outline-light me-3"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>isActive? "btn btn-warning" : "btn btn-outline-warning"
            }
          >
            <FaShoppingCart />
          </NavLink>

        </div>
      </div>
    </nav>
  );
}
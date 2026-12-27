// src/components/Navbar.tsx
// The employees count of session 5 is gone: there is no global employees array
// any more - each page asks the server. (Sharing data between pages: Context, session 10)
import { NavLink } from 'react-router-dom';

const Navbar = () => (
    <nav className="portal-navbar">
        <h2>Afeka HR Portal</h2>
        <div className="portal-links">
            {/* NavLink adds class="active" when the URL matches - see portal.css */}
            <NavLink to="/directory" className="nav-link">
                Directory
            </NavLink>
            <NavLink to="/add" className="nav-link">
                + Add Employee
            </NavLink>
            {/* Final exercise */}
            <NavLink to="/dashboard" className="nav-link">
                Dashboard
            </NavLink>
            {/* Lecture demos (instructor only) */}
            <NavLink to="/demos" className="nav-link">
                Demos
            </NavLink>
        </div>
    </nav>
);

export default Navbar;

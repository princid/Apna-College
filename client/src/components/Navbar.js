import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
	const { user, logout } = useContext(AuthContext);
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<nav className="navbar">
			<Link to="/" className="navbar-brand">
				<span className="navbar-logo">📋</span>
				DSA Sheet
			</Link>
			<div className="navbar-links">
				{user ? (
					<>
						<span className="navbar-user">
							<span className="navbar-greeting">Welcome,</span> {user.name}
						</span>
						<button
							onClick={handleLogout}
							className="nav-btn nav-btn-logout"
						>
							Logout
						</button>
					</>
				) : (
					<>
						<Link to="/login" className="nav-btn nav-btn-outline">
							Login
						</Link>
						<Link to="/register" className="nav-btn nav-btn-filled">
							Register
						</Link>
					</>
				)}
			</div>
		</nav>
	);
};

export default Navbar;

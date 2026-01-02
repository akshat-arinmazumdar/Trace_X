import { NavLink } from "../constants"

const NavBar = () => {
  return (
    <header className="navbar">
      <nav className="navbar-nav">
        <img src="/logo.svg" alt="Logo" className="navbar-logo" />

        <ul className="navbar-links">
          {NavLink.map((link, index) => (
            <li key={index} className="navbar-link">{link.label}</li>
          ))}
        </ul>

        <div className="navbar-auth">
          <div className="navbar-login-group">
            <img src="/profile.svg" alt="Profile" className="navbar-profile-icon" />
            <a href="#login" className="navbar-link navbar-login">Log In</a>
          </div>
          <button className="navbar-button">Register</button>
        </div>

      </nav>
    </header>
  )
}

export default NavBar
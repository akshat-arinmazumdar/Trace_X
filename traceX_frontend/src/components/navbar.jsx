import { NavLink } from "../constants"

const NavBar = () => {
  return (
    <header className="navbar">
      <nav className="navbar-nav">
        <div className="navbar-logo">TraceX</div>

        <ul className="navbar-links">
          {NavLink.map((link, index) => (
            <li key={index}><a href={link.href} className="navbar-link">{link.label}</a></li>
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
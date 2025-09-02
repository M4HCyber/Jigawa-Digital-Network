import { NavLink } from "react-router-dom";
import Logo from "./Logo";

function NavLinks() {
  return (
    <nav className="flex items-center justify-center">
      <Logo />
      <NavLink to="/">Home</NavLink>
      <NavLink to=".news">News</NavLink>
      <NavLink to="/community">Community</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/events">Events</NavLink>
      <NavLink to="/learning">Learning</NavLink>
    </nav>
  );
}

export default NavLinks;

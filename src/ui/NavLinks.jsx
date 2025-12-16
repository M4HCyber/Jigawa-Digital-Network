import { NavLink } from "react-router-dom";
import linkClass from "../services/helper";
import { useApp } from "../../context/AppContext";

function NavLinks() {
  const { isMobileNavOpen } = useApp();
  return (
    <nav
      className={`${!isMobileNavOpen ? "max-md:hidden" : ""} duration-400 z-50 flex flex-wrap items-center justify-between font-semibold text-grey-700-secondary transition-colors ease-in-out max-md:absolute max-md:left-0 max-md:top-[4.4rem] max-md:w-full max-md:flex-col max-md:items-start max-md:space-y-8 max-md:bg-primary max-md:px-10 max-md:py-10 max-md:text-2xl sm:gap-7 md:flex-nowrap`}
    >
      <NavLink to="/home" className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/news" className={linkClass}>
        News
      </NavLink>
      <NavLink to="/community" className={linkClass}>
        Community
      </NavLink>
      <NavLink to="/services" className={linkClass}>
        Services
      </NavLink>
      <NavLink to="/events" className={linkClass}>
        Events
      </NavLink>
      <NavLink to="/learning" className={linkClass}>
        Learning
      </NavLink>
    </nav>
  );
}

export default NavLinks;

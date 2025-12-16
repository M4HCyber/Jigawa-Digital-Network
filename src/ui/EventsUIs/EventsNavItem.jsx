import { NavLink } from "react-router-dom";

function EventsNavItem() {
  return (
    <ul className="flex flex-wrap items-center gap-3 border-b-[1px] border-border-subtle px-2 py-1 font-semibold text-grey-700-secondary lg:gap-5">
      <NavLink className="text-primary-600-link">All</NavLink>
      <NavLink>Training</NavLink>
      <NavLink>Networking</NavLink>
      <NavLink>Conference</NavLink>
    </ul>
  );
}

export default EventsNavItem;

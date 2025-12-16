import Input from "../Input";
import EventsDropDownFilter from "./EventsDropDownFilter";
import EventsNavItem from "./EventsNavItem";

function EventsNav() {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-8">
      <EventsNavItem />
      <div className="flex gap-2 max-sm:hidden">
        <EventsDropDownFilter />
        <Input />
      </div>
    </div>
  );
}

export default EventsNav;

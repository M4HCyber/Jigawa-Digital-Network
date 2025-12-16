import { useApp } from "../../../context/AppContext";
import { events } from "../../services/Events";
import { filterEvents } from "../../services/helper";

// import { getDaysInMonths } from "../../services/helper";
import EventsCardItem from "./EventsCardItem";

function EventsCard() {
  const { homeEventDropDownValue } = useApp();
  // console.log(new Date().getMonth() + 1);

  // let sortedItem;
  // // let sortedItem;
  // if (homeEventDropDownValue === "this-week")
  //   sortedItem = events.filter((e) => {
  //     return (
  //       Number(e.date.split("/").at(0)) === new Date().getMonth() + 1 &&
  //       e.date.split("/").at(1) - new Date().getDate() <= 7
  //     );
  //   });
  // if (homeEventDropDownValue === "all") sortedItem = events;
  // if (homeEventDropDownValue === "this-month")
  //   sortedItem = events.filter((e) => {
  //     return (
  //       Number(e.date.split("/").at(0)) === new Date().getMonth() + 1 &&
  //       e.date.split("/").at(1) - new Date().getDate() <= 30
  //     );
  //   });
  // if (homeEventDropDownValue === "next-30-days")
  //   sortedItem = events.filter((e) => {
  //     return (
  //       Number(e.date.split("/").at(0)) === new Date().getMonth() + 1 ||
  //       (Number(e.date.split("/").at(0)) === new Date().getMonth() + 2 &&
  //         e.date.split("/").at(1) - new Date().getDate() <= 30 &&
  //         e.date.split("/").at(1) - new Date().getDate() >= 0)
  //     );
  //   });
  // if (homeEventDropDownValue === "custom") sortedItem = events;
  //   if (sortSelected === "description") sortedItem = item.slice().sort((a, b) => a.description.localeCompare(b.description));
  //   if (sortSelected === "packed") sortedItem = item.slice().sort((a, b) => Number(a.packed) - Number(b.packed));

  const { startIndex, endIndex } = useApp();
  const paginatedEvents = filterEvents(events, homeEventDropDownValue).slice(
    startIndex,
    endIndex,
  );
  return (
    <div className="grid justify-between gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {paginatedEvents?.map((event) => {
        return <EventsCardItem event={event} key={event.id} />;
      })}
    </div>
  );
}

export default EventsCard;

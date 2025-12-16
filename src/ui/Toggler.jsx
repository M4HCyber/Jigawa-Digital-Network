import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useApp } from "../../context/AppContext";
import { events } from "../services/Events";
import { filterEvents } from "../services/helper";

function Toggler() {
  const { dispatch, endIndex } = useApp();
  const filteredLength = filterEvents(events).length;
  console.log(endIndex, filteredLength);

  return (
    <div className="flex items-center justify-center gap-5 text-2xl">
      <button
        className="hover:text-grey-800-inverse disabled:opacity-50"
        disabled={endIndex <= 3}
        onClick={() =>
          dispatch({
            type: "app/paginatedHomeEvent",
            payload: -1,
          })
        }
      >
        <HiChevronLeft />
      </button>

      <button
        className="hover:text-grey-800-inverse disabled:opacity-50"
        disabled={filteredLength < endIndex}
        onClick={() =>
          dispatch({
            type: "app/paginatedHomeEvent",
            payload: +1,
          })
        }
      >
        <HiChevronRight />
      </button>
    </div>
  );
}

export default Toggler;

import { HiArrowUpRight } from "react-icons/hi2";
import { getMonthShortName } from "../../services/helper";

function EventsCardItem({ event }) {
  const { imgUrl, title, time, description, days, date } = event;
  return (
    <div className="group flex cursor-pointer flex-col gap-3">
      <div className="h-full">
        <img src={imgUrl} alt={imgUrl} className="h-full w-[100%]" />
      </div>
      <div className="grid grid-cols-[auto_auto] gap-2">
        <p className="text-sm font-semibold uppercase text-primary">
          {getMonthShortName(date[0])}
        </p>
        <p className="text-sm uppercase">{time}</p>
        <p className="font-semibold">
          {date[0]}-{Number(date[0]) + Number(days)}
        </p>
        <div>
          <h3 className="flex items-center justify-between font-semibold hover:translate-x-0">
            {title}{" "}
            <span className="text-icon-default group-hover:translate-x-[1px] group-hover:text-primary-600-link">
              <HiArrowUpRight />
            </span>
          </h3>
          <p className="w-[90%] text-dark-secondary">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default EventsCardItem;
